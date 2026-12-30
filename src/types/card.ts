export type Locale = "en" | "zh";

export interface LocalizedText {
  en: string;
  zh: string;
}

export type CardNetwork =
  | "Visa"
  | "Mastercard"
  | "Amex"
  | "UnionPay"
  | "Discover"
  | "JCB";
export type CustodyType = "self-custody" | "custodial" | "hybrid";
export type CardType = "debit" | "credit" | "prepaid";
export type CardStatus = "active" | "waitlist" | "discontinued" | "watchlist";
export type CardCategory = "crypto" | "neobank" | "hk-bank" | "brokerage";
export type MaintenanceTier = 1 | 2 | 3;
export type UnverifiedField =
  | "issuance"
  | "annualFee"
  | "fx"
  | "cashback"
  | "kyc";

export type CnEligibility =
  | "supported"
  | "passport-only"
  | "restricted"
  | "not-supported"
  | "unknown";
export type MerchantSupport = "verified" | "partial" | "blocked" | "untested";

export type ScenarioSlug =
  | "ai-subscriptions"
  | "high-cashback"
  | "zero-fx-travel"
  | "self-custody"
  | "cn-friendly";

export type CardPattern = "mesh" | "rings" | "grid" | "waves" | "metallic";

export interface CryptoCard {
  slug: string;
  name: string;
  issuer: string;
  /** Stable issuer key for grouping multiple tiers/regional variants (e.g. "etherfi", "kast") */
  issuerId?: string;
  /** Optional product tier label (e.g. "Core", "Luxe", "Metal") */
  tierName?: string;
  /** Product category for scaling beyond crypto cards into neobanks, HK banks & brokerages */
  category?: CardCategory;
  /** 1 = Core high-conversion card (weekly/biweekly audit), 2 = Long-tail active (monthly), 3 = Waitlist/Discontinued */
  maintenanceTier?: MaintenanceTier;
  network: CardNetwork;
  cardType: CardType;
  custody: CustodyType;
  status: CardStatus;
  verifiedAt?: string;
  /** Last automated URL/hash monitor timestamp (YYYY-MM-DD) */
  lastCheckedAt?: string;
  /** Official fee/pricing schedule URL for automated diff monitoring */
  pricingUrl?: string;
  /** Official terms or KYC eligibility URL */
  termsUrl?: string;
  /** Honest markers for long-tail cards where specific fields are pending verification */
  unverifiedFields?: UnverifiedField[];
  /** Recommended active alternative card slugs when status === "discontinued" */
  replacementSlugs?: string[];
  /** Mandatory token lockup / staking threshold in USD required to unlock the listed tier (e.g. CRO lockup) */
  minStakeUsd?: number;
  monthlyVolumeUsd: number | null;
  visual: {
    /** Optional explicit official card-face image path (auto-mapped from public/cards/<slug>.webp when omitted) */
    imageUrl?: string;
    /** Explicit CSS background gradient so it never gets purged by Tailwind */
    bgStyle: string;
    accent: string;
    textTone: "light" | "dark";
    chipStyle: "gold" | "silver";
    tierLabel: string;
    pattern?: CardPattern;
    last4?: string;
    monogram?: string;
  };
  fees: {
    virtualIssuanceUsd: number;
    physicalIssuanceUsd: number | null;
    annualFeeUsd: number;
    monthlyFeeUsd: number;
    cryptoConversionPct: number;
    fxUsdPct: number;
    fxNonUsdPct: number;
    atmFeeNote: LocalizedText;
  };
  rewards: {
    baseCashbackPct: number;
    maxCashbackPct: number;
    monthlyCapUsd: number | null;
    rewardToken: string;
    note: LocalizedText;
  };
  eligibility: {
    cnEligibility: CnEligibility;
    cnKycNote: LocalizedText;
    regionsCount: number;
    regionSummary: LocalizedText;
    usSupported: boolean | null;
    euSupported: boolean | null;
    apacSupported: boolean | null;
  };
  wallets: {
    applePay: boolean | null;
    googlePay: boolean | null;
    alipayWechat: MerchantSupport;
  };
  aiSaasMatrix: {
    chatgpt: MerchantSupport;
    claude: MerchantSupport;
    cursorGithub: MerchantSupport;
    cloudflareVercel: MerchantSupport;
    xPremium: MerchantSupport;
  };
  supportedAssets: string[];
  summary: LocalizedText;
  pros: {
    en: string[];
    zh: string[];
  };
  gotchas: {
    en: string[];
    zh: string[];
  };
  scenarios: ScenarioSlug[];
}

export interface ScenarioDefinition {
  slug: ScenarioSlug;
  title: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
  editorialTip: LocalizedText;
}
