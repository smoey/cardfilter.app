import type {
  CardCategory,
  CardStatus,
  CnEligibility,
  CryptoCard,
  UnverifiedField,
} from "@/types/card";

export const DEFAULT_SPEND = { monthlyUsdSpend: 1200, monthlyNonUsdSpend: 500, needPhysical: false };
export const RESULTS_PAGE_SIZE = 30;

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

export type CalculatorRankableCard = CardRates & {
  status?: CardStatus;
  category?: CardCategory;
  minStakeUsd?: number;
  unverifiedFields?: UnverifiedField[];
  eligibility?: { cnEligibility: CnEligibility };
  name?: string;
  issuer?: string;
};

export interface CalculatorFilterOptions {
  /** Exclude discontinued, waitlist, and watchlist cards (default: true) */
  activeOnly?: boolean;
  /** Exclude cards with unverified fee or cashback fields (default: true) */
  excludeUnverifiedFees?: boolean;
  /** Exclude cards requiring high token lockups / staking (default: true) */
  excludeHighStake?: boolean;
  /** Only include CN / passport friendly cards (default: false) */
  cnOnly?: boolean;
  /** Filter by product category (default: "all") */
  category?: CardCategory | "all";
  /** Optional text query matching name or issuer */
  query?: string;
}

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
  const years = months / 12;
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
    card.fees.annualFeeUsd * years + card.fees.monthlyFeeUsd * months;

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

export function rankCardsByNetReturn<T extends CalculatorRankableCard>(
  cards: T[],
  input: CalculatorInput,
  options: CalculatorFilterOptions = {},
): CardEconomicsResult<T>[] {
  const {
    activeOnly = true,
    excludeUnverifiedFees = true,
    excludeHighStake = true,
    cnOnly = false,
    category = "all",
    query = "",
  } = options;
  const q = query.trim().toLowerCase();

  return cards
    .filter((card) => {
      if (activeOnly && card.status && card.status !== "active") return false;
      if (
        excludeUnverifiedFees &&
        card.unverifiedFields?.some((field) => field !== "kyc")
      ) {
        return false;
      }
      if (excludeHighStake && (card.minStakeUsd ?? 0) > 0) return false;
      if (input.needPhysical && card.fees.physicalIssuanceUsd === null) {
        return false;
      }
      if (category !== "all" && (card.category ?? "crypto") !== category) {
        return false;
      }
      if (cnOnly && card.eligibility) {
        if (
          card.eligibility.cnEligibility !== "supported" &&
          card.eligibility.cnEligibility !== "passport-only"
        ) {
          return false;
        }
      }
      if (q) {
        const hay = `${card.name ?? ""} ${card.issuer ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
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
