import { SITE_CONFIG } from "@/config/site";
import type {
  CardCategory,
  CryptoCard,
  Locale,
  MaintenanceTier,
  UnverifiedField,
} from "@/types/card";

export function getIssuerKey(card: CryptoCard): string {
  if (card.issuerId) return card.issuerId;
  return card.issuer
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getCardCategory(card: CryptoCard): CardCategory {
  return card.category ?? "crypto";
}

export function getMaintenanceTier(card: CryptoCard): MaintenanceTier {
  if (card.maintenanceTier) return card.maintenanceTier;
  if (card.status === "waitlist" || card.status === "discontinued") return 3;
  if ((card.monthlyVolumeUsd ?? 0) >= 10_000_000) return 1;
  return 2;
}

export function isFieldUnverified(
  card: Pick<CryptoCard, "unverifiedFields">,
  field: UnverifiedField
): boolean {
  return Boolean(card.unverifiedFields?.includes(field));
}

/**
 * Slimmed-down projection passed from Server Components to CardWallClient.
 * Strips detail-only prose (pros, gotchas, ATM/KYC/reward notes) and the inactive locale
 * to cut homepage RSC payload size by ~65% as the catalog scales to 600+ cards.
 */
export interface CardWallItem {
  slug: CryptoCard["slug"];
  name: CryptoCard["name"];
  issuer: CryptoCard["issuer"];
  issuerId?: CryptoCard["issuerId"];
  category: CardCategory;
  maintenanceTier: MaintenanceTier;
  network: CryptoCard["network"];
  cardType: CryptoCard["cardType"];
  custody: CryptoCard["custody"];
  status: CryptoCard["status"];
  verifiedAt: CryptoCard["verifiedAt"];
  monthlyVolumeUsd: CryptoCard["monthlyVolumeUsd"];
  minStakeUsd?: CryptoCard["minStakeUsd"];
  pricingUrl?: CryptoCard["pricingUrl"];
  termsUrl?: CryptoCard["termsUrl"];
  unverifiedFields?: CryptoCard["unverifiedFields"];
  visual: CryptoCard["visual"];
  summaryText: string;
  supportedAssets: CryptoCard["supportedAssets"];
  scenarios: CryptoCard["scenarios"];
  regions: { us: boolean | null; eu: boolean | null; apac: boolean | null };
  fees: {
    monthlyFeeUsd: number;
    physicalIssuanceUsd: number | null;
    fxUsdPct: number;
    virtualIssuanceUsd: number;
    annualFeeUsd: number;
    cryptoConversionPct: number;
    fxNonUsdPct: number;
  };
  rewards: {
    baseCashbackPct: number;
    maxCashbackPct: number;
    monthlyCapUsd: number | null;
  };
  eligibility: {
    cnEligibility: CryptoCard["eligibility"]["cnEligibility"];
  };
  wallets: CryptoCard["wallets"];
  aiSaasMatrix: CryptoCard["aiSaasMatrix"];
}

export function toCardWallItems(
  cards: CryptoCard[],
  locale: Locale
): CardWallItem[] {
  return cards.map((card) => ({
    slug: card.slug,
    name: card.name,
    issuer: card.issuer,
    issuerId: card.issuerId,
    category: getCardCategory(card),
    maintenanceTier: getMaintenanceTier(card),
    network: card.network,
    cardType: card.cardType,
    custody: card.custody,
    status: card.status,
    verifiedAt: card.verifiedAt,
    monthlyVolumeUsd: card.monthlyVolumeUsd,
    ...(card.minStakeUsd !== undefined ? { minStakeUsd: card.minStakeUsd } : {}),
    ...(card.pricingUrl ? { pricingUrl: card.pricingUrl } : {}),
    ...(card.termsUrl ? { termsUrl: card.termsUrl } : {}),
    ...(card.unverifiedFields ? { unverifiedFields: card.unverifiedFields } : {}),
    visual: card.visual,
    summaryText: card.summary[locale],
    supportedAssets: card.supportedAssets,
    regions: { us: card.eligibility.usSupported, eu: card.eligibility.euSupported, apac: card.eligibility.apacSupported },
    scenarios: card.scenarios,
    fees: {
      monthlyFeeUsd: card.fees.monthlyFeeUsd,
      physicalIssuanceUsd: card.fees.physicalIssuanceUsd,
      fxUsdPct: card.fees.fxUsdPct,
      virtualIssuanceUsd: card.fees.virtualIssuanceUsd,
      annualFeeUsd: card.fees.annualFeeUsd,
      cryptoConversionPct: card.fees.cryptoConversionPct,
      fxNonUsdPct: card.fees.fxNonUsdPct,
    },
    rewards: {
      baseCashbackPct: card.rewards.baseCashbackPct,
      maxCashbackPct: card.rewards.maxCashbackPct,
      monthlyCapUsd: card.rewards.monthlyCapUsd,
    },
    eligibility: {
      cnEligibility: card.eligibility.cnEligibility,
    },
    wallets: card.wallets,
    aiSaasMatrix: card.aiSaasMatrix,
  }));
}

/**
 * Slimmed-down projection for /calculator and /tools/net-cashback.
 * Drops all bilingual prose (summaries, pros, gotchas, notes), cutting RSC payload by ~80%.
 */
export interface CalculatorCardItem {
  slug: CryptoCard["slug"];
  name: CryptoCard["name"];
  issuer: CryptoCard["issuer"];
  issuerId?: CryptoCard["issuerId"];
  category: CardCategory;
  network: CryptoCard["network"];
  cardType: CryptoCard["cardType"];
  custody: CryptoCard["custody"];
  status: CryptoCard["status"];
  minStakeUsd?: CryptoCard["minStakeUsd"];
  pricingUrl?: CryptoCard["pricingUrl"];
  termsUrl?: CryptoCard["termsUrl"];
  unverifiedFields?: CryptoCard["unverifiedFields"];
  visual: CryptoCard["visual"];
  fees: Omit<CryptoCard["fees"], "atmFeeNote">;
  rewards: Pick<CryptoCard["rewards"], "baseCashbackPct" | "monthlyCapUsd">;
  eligibility: {
    cnEligibility: CryptoCard["eligibility"]["cnEligibility"];
  };
}

export function toCalculatorItems(cards: CryptoCard[]): CalculatorCardItem[] {
  return cards.map((card) => {
    const { atmFeeNote: _atm, ...fees } = card.fees;
    return {
      slug: card.slug,
      name: card.name,
      issuer: card.issuer,
      issuerId: card.issuerId,
      category: getCardCategory(card),
      network: card.network,
      cardType: card.cardType,
      custody: card.custody,
      status: card.status,
      ...(card.minStakeUsd !== undefined ? { minStakeUsd: card.minStakeUsd } : {}),
      ...(card.pricingUrl ? { pricingUrl: card.pricingUrl } : {}),
      ...(card.termsUrl ? { termsUrl: card.termsUrl } : {}),
      ...(card.unverifiedFields ? { unverifiedFields: card.unverifiedFields } : {}),
      visual: card.visual,
      fees,
      rewards: {
        baseCashbackPct: card.rewards.baseCashbackPct,
        monthlyCapUsd: card.rewards.monthlyCapUsd,
      },
      eligibility: {
        cnEligibility: card.eligibility.cnEligibility,
      },
    };
  });
}

/**
 * Slimmed-down projection for /compare and /compare-index.json.
 * Contains only the scalar metrics rendered in the comparison matrix (~85% smaller than full CryptoCard).
 */
export interface CompareCardItem {
  slug: CryptoCard["slug"];
  name: CryptoCard["name"];
  issuer: CryptoCard["issuer"];
  issuerId?: CryptoCard["issuerId"];
  category: CardCategory;
  network: CryptoCard["network"];
  cardType: CryptoCard["cardType"];
  custody: CryptoCard["custody"];
  status: CryptoCard["status"];
  monthlyVolumeUsd: CryptoCard["monthlyVolumeUsd"];
  minStakeUsd?: CryptoCard["minStakeUsd"];
  pricingUrl?: CryptoCard["pricingUrl"];
  termsUrl?: CryptoCard["termsUrl"];
  unverifiedFields?: CryptoCard["unverifiedFields"];
  visual: CryptoCard["visual"];
  fees: Omit<CryptoCard["fees"], "atmFeeNote">;
  rewards: Omit<CryptoCard["rewards"], "note">;
  eligibility: {
    cnEligibility: CryptoCard["eligibility"]["cnEligibility"];
  };
  wallets: CryptoCard["wallets"];
  aiSaasMatrix: CryptoCard["aiSaasMatrix"];
}

export function toCompareCardItem(card: CryptoCard): CompareCardItem {
  const { atmFeeNote: _atm, ...fees } = card.fees;
  const { note: _note, ...rewards } = card.rewards;
  return {
    slug: card.slug,
    name: card.name,
    issuer: card.issuer,
    issuerId: card.issuerId,
    category: getCardCategory(card),
    network: card.network,
    cardType: card.cardType,
    custody: card.custody,
    status: card.status,
    monthlyVolumeUsd: card.monthlyVolumeUsd,
    ...(card.minStakeUsd !== undefined ? { minStakeUsd: card.minStakeUsd } : {}),
    ...(card.pricingUrl ? { pricingUrl: card.pricingUrl } : {}),
    ...(card.termsUrl ? { termsUrl: card.termsUrl } : {}),
    ...(card.unverifiedFields ? { unverifiedFields: card.unverifiedFields } : {}),
    visual: card.visual,
    fees,
    rewards,
    eligibility: {
      cnEligibility: card.eligibility.cnEligibility,
    },
    wallets: card.wallets,
    aiSaasMatrix: card.aiSaasMatrix,
  };
}

/**
 * Slimmed-down projection for /favorites.
 */
export interface FavoriteCardItem {
  slug: CryptoCard["slug"];
  name: CryptoCard["name"];
  issuer: CryptoCard["issuer"];
  issuerId?: CryptoCard["issuerId"];
  network: CryptoCard["network"];
  cardType: CryptoCard["cardType"];
  custody: CryptoCard["custody"];
  status: CryptoCard["status"];
  pricingUrl?: CryptoCard["pricingUrl"];
  termsUrl?: CryptoCard["termsUrl"];
  visual: CryptoCard["visual"];
  summaryText: string;
  fees: {
    annualFeeUsd: number;
    cryptoConversionPct: number;
    fxNonUsdPct: number;
  };
  rewards: {
    baseCashbackPct: number;
  };
  eligibility: {
    cnEligibility: CryptoCard["eligibility"]["cnEligibility"];
  };
}

export function toFavoriteItems(
  cards: CryptoCard[],
  locale: Locale
): FavoriteCardItem[] {
  return cards.map((card) => ({
    slug: card.slug,
    name: card.name,
    issuer: card.issuer,
    issuerId: card.issuerId,
    network: card.network,
    cardType: card.cardType,
    custody: card.custody,
    status: card.status,
    ...(card.pricingUrl ? { pricingUrl: card.pricingUrl } : {}),
    ...(card.termsUrl ? { termsUrl: card.termsUrl } : {}),
    visual: card.visual,
    summaryText: card.summary[locale],
    fees: {
      annualFeeUsd: card.fees.annualFeeUsd,
      cryptoConversionPct: card.fees.cryptoConversionPct,
      fxNonUsdPct: card.fees.fxNonUsdPct,
    },
    rewards: {
      baseCashbackPct: card.rewards.baseCashbackPct,
    },
    eligibility: {
      cnEligibility: card.eligibility.cnEligibility,
    },
  }));
}

export interface CatalogStats {
  totalCards: number;
  activeCards: number;
  totalIssuers: number;
  selfCustodyCount: number;
  waitlistCount: number;
  discontinuedCount: number;
  tier1Count: number;
}

export function getCatalogStats(cards: CryptoCard[]): CatalogStats {
  const issuers = new Set<string>();
  let activeCards = 0;
  let selfCustodyCount = 0;
  let waitlistCount = 0;
  let discontinuedCount = 0;
  let tier1Count = 0;

  for (const card of cards) {
    issuers.add(getIssuerKey(card));
    if (card.status === "active") activeCards++;
    if (card.status === "waitlist" || card.status === "watchlist") waitlistCount++;
    if (card.status === "discontinued") discontinuedCount++;
    if (card.custody === "self-custody") selfCustodyCount++;
    if (getMaintenanceTier(card) === 1) tier1Count++;
  }

  return {
    totalCards: cards.length,
    activeCards,
    totalIssuers: issuers.size,
    selfCustodyCount,
    waitlistCount,
    discontinuedCount,
    tier1Count,
  };
}

/**
 * Generates a pre-filled GitHub Issue URL for one-click crowd-sourced fee/KYC corrections.
 */
export function buildCardFeedbackUrl(card: CryptoCard, locale: Locale): string {
  const title =
    locale === "zh"
      ? `[数据纠错] ${card.name} (${card.slug}) 费率/KYC 变动`
      : `[Card Update] ${card.name} (${card.slug}) fee or KYC change`;

  const body =
    locale === "zh"
      ? [
          `### 卡片信息`,
          `- 卡片名称：${card.name}`,
          `- Slug：\`${card.slug}\``,
          `- 当前页面核验日期：${card.verifiedAt ?? "—"}`,
          `- 当前记录：虚拟卡 $${card.fees.virtualIssuanceUsd} / 年费 $${card.fees.annualFeeUsd} / 兑换+非美FX ${card.fees.cryptoConversionPct}%+${card.fees.fxNonUsdPct}%`,
          ``,
          `### 变动内容（请填写）`,
          `- 变动项（如：开卡费 / 换汇费 / 返现上限 / CN KYC 政策 / 已停发）：`,
          `- 最新情况：`,
          `- 官方公告或实测截图链接（可选）：`,
        ].join("\n")
      : [
          `### Card Info`,
          `- Card Name: ${card.name}`,
          `- Slug: \`${card.slug}\``,
          `- Current Verified Date: ${card.verifiedAt ?? "—"}`,
          `- Recorded Fees: Virtual $${card.fees.virtualIssuanceUsd} / Annual $${card.fees.annualFeeUsd} / Conv+FX ${card.fees.cryptoConversionPct}%+${card.fees.fxNonUsdPct}%`,
          ``,
          `### What Changed?`,
          `- Field (Issuance / FX / Cashback Cap / KYC Policy / Discontinued):`,
          `- Updated Value:`,
          `- Official Source URL or Evidence (optional):`,
        ].join("\n");

  const params = new URLSearchParams({
    title,
    labels: "card-update",
    body,
  });
  return `${SITE_CONFIG.repoUrl}/issues/new?${params.toString()}`;
}

/**
 * Generates a pre-filled GitHub Issue URL for submitting a new card to CardFilter.
 */
export function buildSubmitCardUrl(locale: Locale): string {
  const title =
    locale === "zh"
      ? `[提交新卡] 建议收录：`
      : `[New Card] Suggest adding: `;

  const body =
    locale === "zh"
      ? [
          `### 新卡基本信息`,
          `- 卡片名称：`,
          `- 发行方 / 官网链接：`,
          `- 类别（加密 U 卡 / 海外数字银行 / 港卡 / 券商卡 / 内测新卡）：`,
          `- 卡组织（Visa / Mastercard）：`,
          `- 开卡费 / 年费 / 换汇费（如不确定可填“待核验”）：`,
          `- CN 身份/护照申请情况：`,
          `- 备注或实测体验：`,
        ].join("\n")
      : [
          `### New Card Details`,
          `- Card Name:`,
          `- Issuer / Official Website:`,
          `- Category (Crypto Card / Neobank / HK Bank / Brokerage / Waitlist):`,
          `- Network (Visa / Mastercard):`,
          `- Fees (Issuance / Annual / FX — write "Unknown" if unsure):`,
          `- KYC & Regional Availability:`,
          `- Notes / Real-world billing experience:`,
        ].join("\n");

  const params = new URLSearchParams({
    title,
    labels: "new-card",
    body,
  });
  return `${SITE_CONFIG.repoUrl}/issues/new?${params.toString()}`;
}
// Stable placement lets a cold favorites page request only matching buckets.
export function favoriteBucket(slug: string, count: number) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  return hash % count;
}

export const WALL_PAGE_SIZE = 18;
export function byVolume(a: CardWallItem, b: CardWallItem) {
  const volDiff = (b.monthlyVolumeUsd ?? 0) - (a.monthlyVolumeUsd ?? 0);
  if (volDiff !== 0) return volDiff;
  if (a.maintenanceTier !== b.maintenanceTier) {
    return a.maintenanceTier - b.maintenanceTier;
  }
  const aUnvCount = a.unverifiedFields?.length ?? 0;
  const bUnvCount = b.unverifiedFields?.length ?? 0;
  if (aUnvCount !== bUnvCount) return aUnvCount - bUnvCount;
  return a.name.localeCompare(b.name, "en");
}
