import type { Locale } from "@/types/card";

const SITE_DOMAIN = "cardfilter.app";

export const SITE_CONFIG = {
  brandName: "CardFilter",
  brandShort: "CardFilter",
  domain: SITE_DOMAIN,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE_DOMAIN}`,
  repoUrl: "https://github.com/smoey/cardfilter.app",
  twitterHandle: "@cardfilterapp",
  contactEmail: `hello@${SITE_DOMAIN}`,
  tagline: {
    en: "Compare 600+ Crypto & Global Cards: True Fees, Cashback, AI Billing & Tools (2026)",
    zh: "2026 全球 600+ 加密卡、U 卡与跨境卡筛选：真实损耗、返现、AI 订阅与实用工具",
  },
  description: {
    en: "Compare 600+ crypto cards, stablecoin U-cards, neobanks, and global cards on CardFilter. Calculate true net cost after FX spreads and monthly caps, verify ChatGPT/Claude billing, read opening guides, and use 10 free card tools.",
    zh: "CardFilter 收录 600+ 全球加密卡、U 卡、数字银行与跨境卡片，透明测算换汇点差、返现上限与 CN 申请门槛，提供 ChatGPT/Claude 支付兼容性记录、开卡攻略资讯以及 10 款免费实用工具。",
  },
  defaultLocale: "en" as Locale,
  locales: ["en", "zh"] as const,
  dataUpdatedLabel: {
    en: "Catalog updated Dec 2026",
    zh: "目录更新于 2026 年 12 月",
  },
};
