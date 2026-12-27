import type { LocalizedText } from "@/types/card";
import {
  OFFICIAL_URL_BY_ISSUER,
  OFFICIAL_URL_BY_SLUG,
} from "@/data/card-official-urls";

export interface AffiliateConfig {
  url: string;
  promoCode?: string;
  bonusLabel?: LocalizedText;
  /** True when the link falls back to an official-site web search instead of a direct curated URL */
  isSearchFallback?: boolean;
}

export interface AffiliateCardContext {
  name?: string;
  issuer?: string;
  issuerId?: string;
  pricingUrl?: string;
  termsUrl?: string;
}

function isValidHttpUrl(url?: string): url is string {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

/**
 * Centralized affiliate / referral configuration for flagship cards.
 * Replace any `url` and add `promoCode` with your own partner referral links;
 * all other cards automatically resolve to their verified official URL or a safe search fallback.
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
    url: "https://www.tria.so/",
    bonusLabel: {
      en: "4.5%–6% Cashback · Self-Custody",
      zh: "4.5%–6% 高返现 · 自托管 Visa",
    },
  },
  "coca-card": {
    url: "https://www.coca.xyz/",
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
    url: "https://www.ypt.com/",
    bonusLabel: {
      en: "AI Subscription Friendly · ~$7.5 Issue",
      zh: "AI 订阅实测友好 · 约 7.5U 开卡",
    },
  },
  "bleap-card": {
    url: "https://www.bleap.finance/",
    bonusLabel: {
      en: "0% FX · Up to 20% on AI & Streaming",
      zh: "0% 换汇 · AI 与流媒体最高 20% 返现",
    },
  },
  "solid-prime": {
    url: "https://www.solid.xyz/",
    bonusLabel: {
      en: "4% First $2k/mo · 10% AI Boost",
      zh: "前 $2,000/月 4% 返现 + AI 10% 加码",
    },
  },
  "jupiter-card": {
    url: "https://docs.jup.ag/user-docs/global/spend/jupiter-card",
    bonusLabel: {
      en: "Free 2%–4% Withdrawable USDC",
      zh: "免费卡 2%–4% 可提现 USDC 返现",
    },
  },
  "ethena-pay": {
    url: "https://pay.ethena.fi/",
    bonusLabel: {
      en: "4% First $2.5k/mo · Earn+ Yield",
      zh: "前 $2,500/月 4% 返现 + Earn+ 生息",
    },
  },
  "lava-card": {
    url: "https://www.lava.xyz/",
    bonusLabel: {
      en: "BTC Collateral Credit · 0% FX",
      zh: "BTC 抵押信用消费 · 0% 换汇",
    },
  },
  "avici-signature": {
    url: "https://avici.money/",
    bonusLabel: {
      en: "Self-Custody Secured Visa Signature",
      zh: "自托管抵押 Visa Signature",
    },
  },
  "rizon-emerald": {
    url: "https://www.getrizon.com/",
    bonusLabel: {
      en: "Free Virtual · Up to 2.5%–5% Back",
      zh: "免费虚拟卡 · 最高 2.5%–5% 返现",
    },
  },
  "binance-mastercard": {
    url: "https://www.binance.com/",
    bonusLabel: {
      en: "Official Binance Card Portal",
      zh: "币安官方卡片入口",
    },
  },
  "coinbase-card": {
    url: "https://www.coinbase.com/card",
    bonusLabel: {
      en: "US 0% USDC Spend · No Annual Fee",
      zh: "美区 USDC 0 损耗 · 免年费",
    },
  },
  "gemini-credit-card": {
    url: "https://www.gemini.com/credit-card",
    bonusLabel: {
      en: "Up to 4% Instant Crypto Rewards",
      zh: "最高 4% 即时加密货币返现",
    },
  },
  kucard: {
    url: "https://www.kucoin.com/kucard",
    bonusLabel: {
      en: "EEA Visa · Up to 8.5% Cashback",
      zh: "欧洲区 Visa · 最高 8.5% 返现",
    },
  },
  "wirex-one": {
    url: "https://www.wirexapp.com/",
    bonusLabel: {
      en: "130+ Countries · 0% Interbank FX",
      zh: "130+ 国通用 · 0% 银行间换汇",
    },
  },
  "safepal-fiat24": {
    url: "https://www.safepal.com/",
    bonusLabel: {
      en: "Free Swiss IBAN + CN KYC Friendly",
      zh: "免费瑞士 IBAN + 支持 CN 身份认证",
    },
  },
  "pokepay-virtual": {
    url: "https://pokepay.cc/",
    bonusLabel: {
      en: "$5 Promo Virtual · 3DS Verified",
      zh: "邀请价 $5 开卡 · 支持 3DS 验证",
    },
  },
  "phantom-card": {
    url: "https://phantom.com/cash",
    bonusLabel: {
      en: "Native Phantom Wallet Visa",
      zh: "Phantom 钱包原生自托管 Visa",
    },
  },
  "exa-card": {
    url: "https://www.exactly.app/exa-card",
    bonusLabel: {
      en: "DeFi Fixed-Rate Installments",
      zh: "链上固定利率分期 Visa 卡",
    },
  },
  "pulsar-pro": {
    url: "https://pulsar.money/",
    bonusLabel: {
      en: "5% Points · 73 Countries",
      zh: "5% 积分返利 · 覆盖 73 国",
    },
  },
  "gnosis-pay": {
    url: "https://gnosispay.com/",
    bonusLabel: {
      en: "Watchlist: Check Wind-Down Notice",
      zh: "观察提醒：个人卡关停迁移中",
    },
  },
};

/**
 * Resolves a guaranteed-valid external application URL for any card:
 * 1. Explicit affiliate / partner URL in AFFILIATE_LINKS[slug]
 * 2. Card's inline verified pricingUrl / termsUrl
 * 3. Curated & inherited official URL from src/data/card-official-urls.ts (by slug or issuerId)
 * 4. Safe official-site search fallback (never returns a dead `#apply-*` anchor)
 */
export function getAffiliateLink(
  slug: string,
  card?: AffiliateCardContext
): AffiliateConfig {
  const configured = AFFILIATE_LINKS[slug];
  if (configured && isValidHttpUrl(configured.url)) {
    return configured;
  }

  const directUrl =
    (isValidHttpUrl(card?.pricingUrl) && card.pricingUrl.trim()) ||
    (isValidHttpUrl(card?.termsUrl) && card.termsUrl.trim()) ||
    (isValidHttpUrl(OFFICIAL_URL_BY_SLUG[slug]) && OFFICIAL_URL_BY_SLUG[slug]) ||
    (card?.issuerId &&
      isValidHttpUrl(OFFICIAL_URL_BY_ISSUER[card.issuerId]) &&
      OFFICIAL_URL_BY_ISSUER[card.issuerId]);

  if (directUrl) {
    return {
      ...configured,
      url: directUrl,
    };
  }

  const label = card?.name || slug.replace(/-/g, " ");
  const issuerPart =
    card?.issuer && !label.toLowerCase().includes(card.issuer.toLowerCase())
      ? ` ${card.issuer}`
      : "";
  const query = `${label}${issuerPart} official card`;

  return {
    ...configured,
    url: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
    isSearchFallback: true,
  };
}
