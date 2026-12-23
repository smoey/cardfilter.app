import type { CryptoCard } from "@/types/card";

export interface CalculatorInput {
  monthlyUsdSpend: number;
  monthlyNonUsdSpend: number;
  needPhysical: boolean;
  months?: number;
}

export type CardRates = {
  fees: Omit<CryptoCard["fees"], "atmFeeNote">;
  rewards: Pick<CryptoCard["rewards"], "baseCashbackPct" | "monthlyCapUsd">;
};

export interface CardEconomicsResult<T extends CardRates = CryptoCard> {
  card: T;
  annualSpend: number;
  issuanceCost: number;
  annualFixedFees: number;
  conversionCost: number;
  fxCost: number;
  totalFees: number;
  annualCashback: number;
  netAnnualUsd: number;
  effectiveNetRatePct: number;
  hitCashbackCap: boolean;
}

export function calculateCardEconomics<T extends CardRates>(
  card: T,
  input: CalculatorInput,
): CardEconomicsResult<T> {
  const months = input.months ?? 12;
  const monthlyTotal =
    Math.max(0, input.monthlyUsdSpend) + Math.max(0, input.monthlyNonUsdSpend);
  const annualUsdSpend = Math.max(0, input.monthlyUsdSpend) * months;
  const annualNonUsdSpend = Math.max(0, input.monthlyNonUsdSpend) * months;
  const annualSpend = annualUsdSpend + annualNonUsdSpend;

  const issuanceCost =
    input.needPhysical && card.fees.physicalIssuanceUsd !== null
      ? card.fees.physicalIssuanceUsd
      : card.fees.virtualIssuanceUsd;

  const annualFixedFees =
    card.fees.annualFeeUsd + card.fees.monthlyFeeUsd * months;

  const conversionCost = annualSpend * (card.fees.cryptoConversionPct / 100);
  const fxCost =
    annualUsdSpend * (card.fees.fxUsdPct / 100) +
    annualNonUsdSpend * (card.fees.fxNonUsdPct / 100);

  const totalFees = issuanceCost + annualFixedFees + conversionCost + fxCost;

  const monthlyCashbackUncapped =
    monthlyTotal * (card.rewards.baseCashbackPct / 100);
  const hitCashbackCap =
    card.rewards.monthlyCapUsd !== null &&
    monthlyCashbackUncapped > card.rewards.monthlyCapUsd;
  const monthlyCashbackActual =
    card.rewards.monthlyCapUsd !== null
      ? Math.min(monthlyCashbackUncapped, card.rewards.monthlyCapUsd)
      : monthlyCashbackUncapped;

  const annualCashback = monthlyCashbackActual * months;
  const netAnnualUsd = annualCashback - totalFees;
  const effectiveNetRatePct =
    annualSpend > 0 ? (netAnnualUsd / annualSpend) * 100 : 0;

  return {
    card,
    annualSpend,
    issuanceCost,
    annualFixedFees,
    conversionCost,
    fxCost,
    totalFees,
    annualCashback,
    netAnnualUsd,
    effectiveNetRatePct,
    hitCashbackCap,
  };
}

export function rankCardsByNetReturn(
  cards: CryptoCard[],
  input: CalculatorInput,
): CardEconomicsResult[] {
  return cards
    .map((card) => calculateCardEconomics(card, input))
    .sort((a, b) => b.netAnnualUsd - a.netAnnualUsd);
}

// Gas comes out of the wallet budget first. Round arrivals down and required
// budgets up to cents, keeping the two directions inverse at cent precision.
export function depositQuote(
  mode: "budget" | "target",
  amount: number,
  feePct: number,
  gas: number,
  fixed: number,
) {
  const cents = Math.round(amount * 100);
  const gasCents = Math.round(gas * 100);
  const fixedCents = Math.round(fixed * 100);
  const retainedBps = 10000 - Math.round(feePct * 100);
  const send =
    mode === "budget"
      ? cents
      : Math.ceil(((cents + fixedCents) * 10000) / retainedBps) + gasCents;
  const arrival =
    Math.floor(((send - gasCents) * retainedBps) / 10000) - fixedCents;
  return {
    requiredSend: send / 100,
    received: Math.max(0, arrival) / 100,
    insufficient: arrival <= 0,
  };
}

export function annualBreakEven(
  fixed: number,
  cashbackPct: number,
  lossPct: number,
  monthlyCap: number | null,
) {
  if (fixed === 0) return 0;
  if (cashbackPct <= lossPct) return null;
  const spend = (fixed * 100) / (cashbackPct - lossPct);
  // Once capped, additional spend can only increase costs.
  if (
    monthlyCap !== null &&
    (spend * cashbackPct) / 100 > monthlyCap * 12 + 1e-8
  )
    return null;
  return spend;
}
