import type { CryptoCard } from "@/types/card";

export interface CalculatorInput {
  monthlyUsdSpend: number;
  monthlyNonUsdSpend: number;
  needPhysical: boolean;
  months?: number;
}

export interface CardEconomicsResult {
  card: CryptoCard;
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

export function calculateCardEconomics(
  card: CryptoCard,
  input: CalculatorInput
): CardEconomicsResult {
  const months = input.months ?? 12;
  const monthlyTotal = Math.max(0, input.monthlyUsdSpend) + Math.max(0, input.monthlyNonUsdSpend);
  const annualUsdSpend = Math.max(0, input.monthlyUsdSpend) * months;
  const annualNonUsdSpend = Math.max(0, input.monthlyNonUsdSpend) * months;
  const annualSpend = annualUsdSpend + annualNonUsdSpend;

  const issuanceCost =
    input.needPhysical && card.fees.physicalIssuanceUsd !== null
      ? card.fees.physicalIssuanceUsd
      : card.fees.virtualIssuanceUsd;

  const annualFixedFees = card.fees.annualFeeUsd + card.fees.monthlyFeeUsd * months;

  const conversionCost = annualSpend * (card.fees.cryptoConversionPct / 100);
  const fxCost =
    annualUsdSpend * (card.fees.fxUsdPct / 100) +
    annualNonUsdSpend * (card.fees.fxNonUsdPct / 100);

  const totalFees = issuanceCost + annualFixedFees + conversionCost + fxCost;

  const monthlyCashbackUncapped = monthlyTotal * (card.rewards.baseCashbackPct / 100);
  const hitCashbackCap =
    card.rewards.monthlyCapUsd !== null &&
    monthlyCashbackUncapped > card.rewards.monthlyCapUsd;
  const monthlyCashbackActual =
    card.rewards.monthlyCapUsd !== null
      ? Math.min(monthlyCashbackUncapped, card.rewards.monthlyCapUsd)
      : monthlyCashbackUncapped;

  const annualCashback = monthlyCashbackActual * months;
  const netAnnualUsd = annualCashback - totalFees;
  const effectiveNetRatePct = annualSpend > 0 ? (netAnnualUsd / annualSpend) * 100 : 0;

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
  input: CalculatorInput
): CardEconomicsResult[] {
  return cards
    .map((card) => calculateCardEconomics(card, input))
    .sort((a, b) => b.netAnnualUsd - a.netAnnualUsd);
}
