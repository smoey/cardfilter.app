import type { LocalizedText } from "@/types/card";

export interface AffiliateConfig {
  url: string;
  promoCode?: string;
  bonusLabel?: LocalizedText;
}

/**
 * Centralized affiliate / referral configuration for all 27 cards.
 * Replace each `url` and `promoCode` with your own partner referral links.
 */
export const AFFILIATE_LINKS: Record<string, AffiliateConfig> = {
  "etherfi-cash": {
    url: "https://www.ether.fi/cash",
    bonusLabel: {
      en: "3% Core Cashback · Free Virtual Card",
      zh: "Core 档 3% 返现 · 虚拟卡免费",
    },
  },
  redotpay: {
    url: "https://www.redotpay.com/",
    bonusLabel: {
      en: "$5 Welcome Credit · Instant Virtual",
      zh: "新人 $5 体验金 · 秒开虚拟卡",
    },
  },
  "kast-card": {
    url: "https://www.kast.xyz/",
    bonusLabel: {
      en: "0% USD Spend · Up to $100 Milestones",
      zh: "美元消费 0% 费率 · 里程碑奖励",
    },
  },
  "bybit-card": {
    url: "https://www.bybit.com/cards/",
    bonusLabel: {
      en: "$0 Annual Fee · Up to 10% VIP Cashback",
      zh: "免年费 · VIP 最高 10% 返现",
    },
  },
  "bitget-wallet-card": {
    url: "https://web3.bitget.com/",
    bonusLabel: {
      en: "0% Fee on First 400 USDT/mo",
      zh: "每月前 400 USDT 消费 0 手续费",
    },
  },
  "plasma-one": {
    url: "https://www.plasma.org/",
    bonusLabel: {
      en: "166 Countries · 0% FX on Premium",
      zh: "支持 166 国 · Premium 档 0% 换汇",
    },
  },
  "metamask-card": {
    url: "https://portfolio.metamask.io/card",
    bonusLabel: {
      en: "Self-Custodial · Up to 3% Back",
      zh: "链上自托管 · 最高 3% 返现",
    },
  },
  "nexo-card": {
    url: "https://nexo.com/crypto-card",
    bonusLabel: {
      en: "Dual Credit/Debit Mode · Up to 2%",
      zh: "信用/借记双模式 · 最高 2% 返现",
    },
  },
  "tria-signature": {
    url: "#apply-tria-signature",
    bonusLabel: {
      en: "4.5%–6% Cashback · Self-Custody",
      zh: "4.5%–6% 高返现 · 自托管 Visa",
    },
  },
  "coca-card": {
    url: "#apply-coca-card",
    bonusLabel: {
      en: "MPC Non-Custodial · Zero Annual Fee",
      zh: "MPC 非托管钱包 · 0 年费",
    },
  },
  "cryptocom-pro": {
    url: "https://crypto.com/cards",
    bonusLabel: {
      en: "0% FX · Lounge Access on Pro",
      zh: "0% 外币换汇 · Pro 含机场贵宾厅",
    },
  },
  "ypt-card": {
    url: "https://www.redotpay.com/",
    bonusLabel: {
      en: "AI Subscription Friendly · ~$7.5 Issue",
      zh: "AI 订阅实测友好 · 约 7.5U 开卡",
    },
  },
  "bleap-card": {
    url: "#apply-bleap-card",
    bonusLabel: {
      en: "0% FX · Up to 20% on AI & Streaming",
      zh: "0% 换汇 · AI 与流媒体最高 20% 返现",
    },
  },
  "solid-prime": {
    url: "#apply-solid-prime",
    bonusLabel: {
      en: "4% First $2k/mo · 10% AI Boost",
      zh: "前 $2,000/月 4% 返现 + AI 10% 加码",
    },
  },
  "jupiter-card": {
    url: "#apply-jupiter-card",
    bonusLabel: {
      en: "Free 2%–4% Withdrawable USDC",
      zh: "免费卡 2%–4% 可提现 USDC 返现",
    },
  },
  "ethena-pay": {
    url: "#apply-ethena-pay",
    bonusLabel: {
      en: "4% Cashback + Earn+ Yield",
      zh: "4% 返现 + Earn+ 高息余额",
    },
  },
  "lava-card": {
    url: "#apply-lava-card",
    bonusLabel: {
      en: "3% BTC Back · 0% FX (US)",
      zh: "日常 3% BTC 返现 · 0% FX（美区）",
    },
  },
  "avici-signature": {
    url: "#apply-avici-signature",
    bonusLabel: {
      en: "True Visa Credit BIN · $30/yr",
      zh: "真实 Visa 信用卡段 · 年费 $30",
    },
  },
  "rizon-emerald": {
    url: "#apply-rizon-emerald",
    bonusLabel: {
      en: "$1 Virtual Trial · 2.5% Back",
      zh: "$1 虚拟卡试用 · 2.5% 返现",
    },
  },
  "binance-mastercard": {
    url: "https://www.binance.com/",
    bonusLabel: {
      en: "$0 Annual · Up to 8% BNB",
      zh: "0 年费 · 最高 8% BNB 返现",
    },
  },
  "coinbase-card": {
    url: "https://www.coinbase.com/card",
    bonusLabel: {
      en: "0% USDC Spend · 0% FX (US)",
      zh: "USDC 消费 0 费率 · 美区合规",
    },
  },
  "gemini-credit-card": {
    url: "https://www.gemini.com/credit-card",
    bonusLabel: {
      en: "Metal Credit · 50+ Crypto Rewards",
      zh: "零年费金属信用卡 · 50+ 币种返现",
    },
  },
  kucard: {
    url: "#apply-kucard",
    bonusLabel: {
      en: "0% EUR FX · Up to 8% KCS",
      zh: "欧元 0% 换汇 · 最高 8% KCS",
    },
  },
  "wirex-one": {
    url: "#apply-wirex-one",
    bonusLabel: {
      en: "130+ Countries · 0% Interbank FX",
      zh: "130+ 国通用 · 0% 银行间换汇",
    },
  },
  "safepal-fiat24": {
    url: "#apply-safepal-fiat24",
    bonusLabel: {
      en: "Free Swiss IBAN + CN KYC Friendly",
      zh: "免费瑞士 IBAN + 支持 CN 身份认证",
    },
  },
  "pokepay-virtual": {
    url: "#apply-pokepay-virtual",
    bonusLabel: {
      en: "$5 Promo Virtual · 3DS Verified",
      zh: "邀请价 $5 开卡 · 支持 3DS 验证",
    },
  },
  "phantom-card": {
    url: "#apply-phantom-card",
    bonusLabel: {
      en: "Native Phantom Wallet Visa",
      zh: "Phantom 钱包原生自托管 Visa",
    },
  },
  "exa-card": {
    url: "#apply-exa-card",
    bonusLabel: {
      en: "DeFi Fixed-Rate Installments",
      zh: "链上固定利率分期 Visa 卡",
    },
  },
  "pulsar-pro": {
    url: "#apply-pulsar-pro",
    bonusLabel: {
      en: "5% Points · 73 Countries",
      zh: "5% 积分返利 · 覆盖 73 国",
    },
  },
  "gnosis-pay": {
    url: "#apply-gnosis-pay",
    bonusLabel: {
      en: "Watchlist: Check Wind-Down Notice",
      zh: "观察提醒：个人卡关停迁移中",
    },
  },
};

export function getAffiliateLink(slug: string): AffiliateConfig {
  return (
    AFFILIATE_LINKS[slug] || {
      url: `#apply-${slug}`,
    }
  );
}
