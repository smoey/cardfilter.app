export type Locale = "en" | "zh";

export interface LocalizedText {
  en: string;
  zh: string;
}

export type CardNetwork = "Visa" | "Mastercard";
export type CustodyType = "self-custody" | "custodial" | "hybrid";
export type CardType = "debit" | "credit" | "prepaid";
export type CnEligibility =
  | "supported"
  | "passport-only"
  | "restricted"
  | "not-supported";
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
  network: CardNetwork;
  cardType: CardType;
  custody: CustodyType;
  status: "active" | "watchlist";
  verifiedAt: string;
  monthlyVolumeUsd: number | null;
  visual: {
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
    usSupported: boolean;
    euSupported: boolean;
    apacSupported: boolean;
  };
  wallets: {
    applePay: boolean;
    googlePay: boolean;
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
