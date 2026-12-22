import type { Locale } from "@/types/card";

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "zh";
}

/** Public path for a route in a locale: English has no prefix, Chinese lives under /zh. */
export function localePath(locale: Locale, path: string): string {
  const clean = !path || path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return locale === "zh" ? `/zh${clean}` : clean || "/";
}

/** Remove the /zh or internal /en runtime prefix to get the unprefixed English path. */
export function stripLocale(pathname: string): string {
  if (pathname === "/zh" || pathname === "/en") return "/";
  if (pathname.startsWith("/zh/") || pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return pathname || "/";
}

export const UI_COPY = {
  en: {
    nav: {
      explore: "Card Wall",
      calculator: "Net Cost",
      compare: "Compare",
      tools: "Tools",
      guides: "Guides",
      aiScenario: "AI Billing",
    },
    hero: {
      badge: "Verified Live Data · Dec 2026",
      title: "Stop guessing crypto card fees.",
      titleAccent: "Compare true net cost & AI billing.",
      subtitle:
        "We track the top live global crypto cards & U-cards with verified FX spreads, cashback caps, CN/global KYC eligibility, and real-world ChatGPT, Claude & Apple Pay billing support.",
      ctaCalculator: "Calculate My Net Cost",
      ctaCompare: "Compare Side-by-Side",
      statCards: "Live Cards Audited",
      statVolume: "Tracked Monthly Volume",
      statBilling: "AI/SaaS Matrix Checks",
    },
    filters: {
      searchPlaceholder: "Search card, issuer, Visa, self-custody...",
      allNetworks: "All Networks",
      allCustody: "All Custody",
      selfCustody: "Self-Custody",
      custodial: "Custodial",
      hybrid: "Hybrid",
      cnOnly: "CN Passport / Friendly",
      applePayOnly: "Apple Pay",
      aiVerifiedOnly: "ChatGPT / Claude Verified",
      sortLabel: "Sort",
      sortNet: "Best Base Cashback",
      sortVolume: "Highest Volume",
      sortLowestFee: "Lowest FX + Conv Fee",
      showing: "Showing",
      cardsUnit: "cards",
      reset: "Reset",
    },
    card: {
      baseCashback: "Base Cashback",
      upTo: "up to",
      fxConv: "Conv + FX",
      annualFee: "Annual Fee",
      virtualFee: "Virtual Card",
      free: "Free",
      cnStatus: "CN KYC",
      details: "Full Audit",
      apply: "Apply",
      addCompare: "Compare",
      addedCompare: "Selected",
      verified: "Verified",
    },
    cnBadge: {
      supported: "CN Supported",
      "passport-only": "Passport / Overseas Proof",
      restricted: "Restricted / Regional",
      "not-supported": "Not for Mainland CN",
      unknown: "KYC Pending",
    },
    merchantBadge: {
      verified: "Verified",
      partial: "Partial / Depends on BIN",
      blocked: "Often Declined",
      untested: "Untested",
    },
    compareBar: {
      selected: "cards selected",
      compareNow: "Compare Side-by-Side",
      clear: "Clear",
      hint: "Select 2 to 4 cards to compare fees, caps & AI billing",
    },
    calculator: {
      title: "True Net Cost & Cashback Calculator",
      subtitle:
        "Headline cashback hides conversion spreads, non-USD FX markups, and monthly caps. Enter your real monthly spend to see which card actually makes or saves you money.",
      usdSpendLabel: "Monthly USD Spend (ChatGPT, SaaS, US merchants)",
      nonUsdSpendLabel: "Monthly Non-USD Spend (Travel, Local FX)",
      physicalToggle: "Include physical card issuance fee (Year 1)",
      netAnnual: "12-Month Net Return",
      totalCashback: "Capped Cashback",
      totalFees: "Total Fees + FX",
      effectiveRate: "Effective Net Rate",
      capHit: "Hits monthly cashback cap",
      rank: "Rank",
    },
    comparePage: {
      title: "Side-by-Side Crypto Card Comparison",
      subtitle:
        "Inspect real conversion spreads, FX fees, cashback ceilings, custody models, and AI/SaaS merchant compatibility.",
      addCard: "Add or swap cards (2–4)",
      rowNetwork: "Network & Type",
      rowCustody: "Custody Model",
      rowIssuance: "Virtual / Physical Issue",
      rowAnnual: "Annual Fee",
      rowConversion: "Crypto Conversion Fee",
      rowFxNonUsd: "Non-USD FX Fee",
      rowCashback: "Base / Max Cashback",
      rowCap: "Base Monthly Cap",
      rowCnKyc: "CN Identity Eligibility",
      rowWallets: "Apple Pay / Google Pay",
      rowAlipay: "Alipay / WeChat Pay",
      rowChatgpt: "ChatGPT / OpenAI",
      rowClaude: "Claude / Anthropic",
      rowDev: "Cursor / GitHub / Vercel",
      rowVolume: "Est. Monthly Volume",
      popularPairs: "Popular Head-to-Head Comparisons",
    },
    detail: {
      backToWall: "Back to Card Wall",
      applyNow: "Apply for Card",
      disclosure:
        "Affiliate disclosure: Applying via our partner link may earn us a commission at no extra cost to you, helping keep fee audits updated.",
      feeSchedule: "Fee & Spread Breakdown",
      rewardsSection: "Cashback & Reward Rules",
      aiMatrixTitle: "AI, SaaS & Mobile Wallet Compatibility",
      kycSection: "KYC & Regional Eligibility",
      prosTitle: "Strengths",
      gotchasTitle: "Fine Print & Gotchas",
      compareWith: "Compare With Other Cards",
      supportedAssets: "Supported Funding Assets",
    },
    footer: {
      disclaimer:
        "Informational & comparison resource only. Card fees, FX spreads, regional availability, and KYC policies change frequently—always verify final terms with the issuer before depositing funds. All card designs, logos, and trademarks belong to their respective issuers.",
      links: "Quick Links",
      scenarios: "Use-Case Guides",
    },
  },
  zh: {
    nav: {
      explore: "卡墙筛选",
      calculator: "损耗计算",
      compare: "对比工具",
      tools: "实用工具",
      guides: "资讯攻略",
      aiScenario: "AI 订阅",
    },
    hero: {
      badge: "实测核验数据 · 2026 年 12 月",
      title: "别被高返现宣传忽悠。",
      titleAccent: "算清全球加密卡真实损耗与 AI 扣费。",
      subtitle:
        "精选活跃发卡的全球主流 U 卡与加密卡，透明拆解换汇点差、返现上限、CN 证件申请门槛，以及 ChatGPT、Claude、Cursor 与 Apple Pay 真实可用性。",
      ctaCalculator: "测算我的真实年化损耗",
      ctaCompare: "多卡横向对比",
      statCards: "精选活跃卡片",
      statVolume: "追踪月消费体量",
      statBilling: "AI / SaaS 场景实测",
    },
    filters: {
      searchPlaceholder: "搜索卡名、发卡方、Visa、自托管...",
      allNetworks: "全部卡组织",
      allCustody: "全部托管模式",
      selfCustody: "链上自托管",
      custodial: "平台托管",
      hybrid: "混合模式",
      cnOnly: "CN 身份/护照可开",
      applePayOnly: "支持 Apple Pay",
      aiVerifiedOnly: "AI 订阅实测通过",
      sortLabel: "排序",
      sortNet: "基础返现最高",
      sortVolume: "消费体量最大",
      sortLowestFee: "综合费率最低",
      showing: "当前展示",
      cardsUnit: "张卡片",
      reset: "重置筛选",
    },
    card: {
      baseCashback: "基础返现",
      upTo: "最高",
      fxConv: "兑换+换汇",
      annualFee: "年费",
      virtualFee: "虚拟卡开卡",
      free: "免费",
      cnStatus: "CN 申请",
      details: "深度评测",
      apply: "去开卡",
      addCompare: "加入对比",
      addedCompare: "已选对比",
      verified: "已核验",
    },
    cnBadge: {
      supported: "支持 CN 证件",
      "passport-only": "护照 / 海外地址证明",
      restricted: "部分地区受限",
      "not-supported": "暂不支持中国大陆",
      unknown: "CN 身份待核验",
    },
    merchantBadge: {
      verified: "实测可用",
      partial: "视卡段而定",
      blocked: "易风控拒付",
      untested: "待实测",
    },
    compareBar: {
      selected: "张卡已加入对比",
      compareNow: "立即横向对比",
      clear: "清空",
      hint: "选择 2 至 4 张卡，对比真实费率、返现封顶与 AI 订阅表现",
    },
    calculator: {
      title: "真实净收益与损耗计算器",
      subtitle:
        "宣传页的“最高 5% 返现”往往藏着 1%–2.2% 的兑换与换汇点差，以及极低的月返现封顶。输入你的真实月消费，直接算出一年下来到底赚了还是亏了。",
      usdSpendLabel: "每月美元消费（ChatGPT、Claude、美区 SaaS 等）",
      nonUsdSpendLabel: "每月非美元外币消费（境外旅行、本地消费等）",
      physicalToggle: "计入首年实体卡开卡/邮寄费",
      netAnnual: "12 个月净收益/损耗",
      totalCashback: "封顶后实际返现",
      totalFees: "总手续费+换汇损耗",
      effectiveRate: "真实净收益率",
      capHit: "已触及月返现上限",
      rank: "排名",
    },
    comparePage: {
      title: "全球加密卡 / U 卡横向对比",
      subtitle:
        "逐项拆解隐形点差、非美货币换汇费、基础返现上限、资金托管安全与 AI/SaaS 扣费兼容性。",
      addCard: "选择或切换对比卡片（2–4 张）",
      rowNetwork: "卡组织与类型",
      rowCustody: "资产托管模式",
      rowIssuance: "虚拟卡 / 实体卡开卡费",
      rowAnnual: "年费",
      rowConversion: "加密货币兑换费",
      rowFxNonUsd: "非美元换汇费 (FX)",
      rowCashback: "基础 / 最高返现",
      rowCap: "基础档月返现上限",
      rowCnKyc: "CN 身份申请条件",
      rowWallets: "Apple Pay / Google Pay",
      rowAlipay: "微信 / 支付宝绑卡",
      rowChatgpt: "ChatGPT / OpenAI",
      rowClaude: "Claude / Anthropic",
      rowDev: "Cursor / GitHub / Vercel",
      rowVolume: "参考月消费额",
      popularPairs: "热门双卡捉对评测",
    },
    detail: {
      backToWall: "返回卡墙",
      applyNow: "前往官方开卡",
      disclosure:
        "返佣披露：通过本站合作伙伴链接申请可能为我们带来推广佣金，不会增加您的任何费用，该收入用于持续维护实测数据。",
      feeSchedule: "费率与隐形点差明细",
      rewardsSection: "返现机制与封顶规则",
      aiMatrixTitle: "AI 订阅、开发者 SaaS 与移动支付实测",
      kycSection: "KYC 门槛与支持地区",
      prosTitle: "核心优势",
      gotchasTitle: "避坑与隐藏条款",
      compareWith: "与其他热门卡对比",
      supportedAssets: "支持入金资产",
    },
    footer: {
      disclaimer:
        "本站仅作公开信息整理与费率测算参考，不构成金融或投资建议。各发卡方费率、换汇点差与地区 KYC 政策变动频繁，入金前请以发卡方最新条款为准。各卡片卡面设计、标志及商标归原发卡机构所有。",
      links: "快捷导航",
      scenarios: "按场景选卡",
    },
  },
} as const;
