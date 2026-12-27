import type {
  CardCategory,
  CardNetwork,
  CardPattern,
  CardStatus,
  CardType,
  CnEligibility,
  CryptoCard,
  CustodyType,
  MaintenanceTier,
  MerchantSupport,
  ScenarioSlug,
  UnverifiedField,
} from "@/types/card";

export interface WaveCardSeed {
  slug: string;
  name: string;
  issuer: string;
  issuerId: string;
  tierName?: string;
  category: CardCategory;
  maintenanceTier: MaintenanceTier;
  network: CardNetwork;
  cardType: CardType;
  custody: CustodyType;
  status?: CardStatus;
  verifiedAt?: string;
  pricingUrl?: string;
  unverifiedFields?: UnverifiedField[];
  replacementSlugs?: string[];
  minStakeUsd?: number;
  monthlyVolumeUsd?: number | null;
  bgStyle: string;
  accent: string;
  chipStyle?: "gold" | "silver";
  tierLabel: string;
  pattern?: CardPattern;
  last4: string;
  monogram: string;
  virtualUsd: number;
  physicalUsd: number | null;
  annualUsd: number;
  convPct: number;
  fxUsdPct?: number;
  fxNonUsdPct: number;
  atmEn: string;
  atmZh: string;
  baseCb: number;
  maxCb: number;
  capUsd: number | null;
  token: string;
  rewardEn: string;
  rewardZh: string;
  cn: CnEligibility;
  cnNoteEn: string;
  cnNoteZh: string;
  regions: number;
  regionEn: string;
  regionZh: string;
  us?: boolean;
  eu?: boolean;
  apac?: boolean;
  applePay?: boolean;
  googlePay?: boolean;
  alipayWechat?: MerchantSupport;
  ai?: MerchantSupport;
  assets: string[];
  summaryEn: string;
  summaryZh: string;
  prosEn: string[];
  prosZh: string[];
  gotchasEn: string[];
  gotchasZh: string[];
  scenarios: ScenarioSlug[];
}

export function buildWaveCard(s: WaveCardSeed): CryptoCard {
  const aiStatus = s.ai ?? (s.status === "discontinued" ? "blocked" : "verified");
  return {
    slug: s.slug,
    name: s.name,
    issuer: s.issuer,
    issuerId: s.issuerId,
    tierName: s.tierName,
    category: s.category,
    maintenanceTier: s.maintenanceTier,
    network: s.network,
    cardType: s.cardType,
    custody: s.custody,
    status: s.status ?? "active",
    verifiedAt: s.verifiedAt ?? "2026-12-23",
    pricingUrl: s.pricingUrl,
    unverifiedFields: s.unverifiedFields,
    replacementSlugs: s.replacementSlugs,
    ...(s.minStakeUsd !== undefined ? { minStakeUsd: s.minStakeUsd } : {}),
    monthlyVolumeUsd: s.monthlyVolumeUsd ?? null,
    visual: {
      bgStyle: s.bgStyle,
      accent: s.accent,
      textTone: "light",
      chipStyle: s.chipStyle ?? "silver",
      tierLabel: s.tierLabel,
      pattern: s.pattern ?? "metallic",
      last4: s.last4,
      monogram: s.monogram,
    },
    fees: {
      virtualIssuanceUsd: s.virtualUsd,
      physicalIssuanceUsd: s.physicalUsd,
      annualFeeUsd: s.annualUsd,
      monthlyFeeUsd: 0,
      cryptoConversionPct: s.convPct,
      fxUsdPct: s.fxUsdPct ?? 0,
      fxNonUsdPct: s.fxNonUsdPct,
      atmFeeNote: { en: s.atmEn, zh: s.atmZh },
    },
    rewards: {
      baseCashbackPct: s.baseCb,
      maxCashbackPct: s.maxCb,
      monthlyCapUsd: s.capUsd,
      rewardToken: s.token,
      note: { en: s.rewardEn, zh: s.rewardZh },
    },
    eligibility: {
      cnEligibility: s.cn,
      cnKycNote: { en: s.cnNoteEn, zh: s.cnNoteZh },
      regionsCount: s.regions,
      regionSummary: { en: s.regionEn, zh: s.regionZh },
      usSupported: s.us ?? false,
      euSupported: s.eu ?? true,
      apacSupported: s.apac ?? false,
    },
    wallets: {
      applePay: s.applePay ?? true,
      googlePay: s.googlePay ?? true,
      alipayWechat: s.alipayWechat ?? "untested",
    },
    aiSaasMatrix: {
      chatgpt: aiStatus,
      claude: aiStatus,
      cursorGithub: aiStatus,
      cloudflareVercel: aiStatus,
      xPremium: aiStatus,
    },
    supportedAssets: s.assets,
    summary: { en: s.summaryEn, zh: s.summaryZh },
    pros: { en: s.prosEn, zh: s.prosZh },
    gotchas: { en: s.gotchasEn, zh: s.gotchasZh },
    scenarios: s.scenarios,
  };
}
