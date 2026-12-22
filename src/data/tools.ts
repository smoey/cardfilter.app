import type { Locale } from "@/types/card";
import { localePath } from "@/lib/i18n";

export type ToolSlug =
  | "spend-friction"
  | "net-cashback"
  | "deposit-calc"
  | "breakeven"
  | "bin-lookup"
  | "no-kyc"
  | "poa-guide"
  | "overseas-sim"
  | "sms-verify";

export interface ToolMeta {
  id: string;
  slug?: ToolSlug;
  href: (locale: Locale) => string;
  icon:
    | "calculator"
    | "coins"
    | "wallet"
    | "trending"
    | "card"
    | "compare"
    | "shield"
    | "file"
    | "send"
    | "message";
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  cta: Record<Locale, string>;
  accent: string;
}

export const TOOLS_CATALOG: ToolMeta[] = [
  {
    id: "spend-friction",
    slug: "spend-friction",
    href: (l) => localePath(l, "/tools/spend-friction"),
    icon: "calculator",
    title: { en: "Spend Friction Calc", zh: "消费磨损计算" },
    description: {
      en: "See the true cost after conversion spread, FX markup, and cashback.",
      zh: "算清扣款、费用与返现后的真实成本",
    },
    cta: { en: "Calc Friction", zh: "计算磨损" },
    accent: "emerald",
  },
  {
    id: "net-cashback",
    slug: "net-cashback",
    href: (l) => localePath(l, "/tools/net-cashback"),
    icon: "coins",
    title: { en: "Net Cashback Calc", zh: "净返现计算" },
    description: {
      en: "Compare tiered rewards and monthly caps after deducting all fees.",
      zh: "计算阶梯奖励与扣费后净收益",
    },
    cta: { en: "Calc Return", zh: "计算返现" },
    accent: "emerald",
  },
  {
    id: "deposit-calc",
    slug: "deposit-calc",
    href: (l) => localePath(l, "/tools/deposit-calc"),
    icon: "wallet",
    title: { en: "Deposit & Arrival Calc", zh: "入金到账计算" },
    description: {
      en: "Calculate exact arrival or required deposit with gas and top-up fees.",
      zh: "按预算或目标到账计算入金费用",
    },
    cta: { en: "Calc Deposit", zh: "计算入金" },
    accent: "teal",
  },
  {
    id: "breakeven",
    slug: "breakeven",
    href: (l) => localePath(l, "/tools/breakeven"),
    icon: "trending",
    title: { en: "Fee Break-Even Calc", zh: "年费回本计算" },
    description: {
      en: "Find the monthly spend required to offset annual and issuance fees.",
      zh: "算出覆盖固定费用所需的消费",
    },
    cta: { en: "Calc Target", zh: "计算回本" },
    accent: "sky",
  },
  {
    id: "bin-lookup",
    slug: "bin-lookup",
    href: (l) => localePath(l, "/tools/bin-lookup"),
    icon: "card",
    title: { en: "Card BIN Lookup", zh: "卡 BIN 查询" },
    description: {
      en: "Inspect card network, issuing region, card type, and AI billing hints.",
      zh: "查卡组织、发卡行与发行地区",
    },
    cta: { en: "Lookup BIN", zh: "开始查询" },
    accent: "indigo",
  },
  {
    id: "compare",
    href: (l) => localePath(l, "/compare"),
    icon: "compare",
    title: { en: "Card Compare", zh: "U 卡对比" },
    description: {
      en: "Compare KYC requirements, issuance fees, spreads, and annual costs.",
      zh: "比较申请条件、开卡费与年费",
    },
    cta: { en: "Compare Now", zh: "开始对比" },
    accent: "indigo",
  },
  {
    id: "no-kyc",
    slug: "no-kyc",
    href: (l) => localePath(l, "/tools/no-kyc"),
    icon: "shield",
    title: { en: "Low / No-KYC Finder", zh: "无需 KYC 卡" },
    description: {
      en: "Explore privacy-friendly, self-custody, and low-friction card tiers.",
      zh: "查找免身份认证与低门槛的卡片",
    },
    cta: { en: "Find Cards", zh: "查找卡片" },
    accent: "emerald",
  },
  {
    id: "poa-guide",
    slug: "poa-guide",
    href: (l) => localePath(l, "/tools/poa-guide"),
    icon: "file",
    title: { en: "Proof of Address Guide", zh: "地址证明" },
    description: {
      en: "Checklist of accepted documents and formatting rules for KYC approval.",
      zh: "查找开户与认证所需的材料",
    },
    cta: { en: "View Guide", zh: "查看指南" },
    accent: "amber",
  },
  {
    id: "overseas-sim",
    slug: "overseas-sim",
    href: (l) => localePath(l, "/tools/overseas-sim"),
    icon: "send",
    title: { en: "Overseas SIM / eSIM", zh: "境外手机卡" },
    description: {
      en: "Pick reliable roaming SMS SIM/eSIM options grouped by country.",
      zh: "按国家挑选境外 SIM / eSIM",
    },
    cta: { en: "Pick SIM", zh: "挑选手机卡" },
    accent: "sky",
  },
  {
    id: "sms-verify",
    slug: "sms-verify",
    href: (l) => localePath(l, "/tools/sms-verify"),
    icon: "message",
    title: { en: "SMS & OTP Guide", zh: "接码平台" },
    description: {
      en: "Compare temporary SMS, rental numbers, and carrier eSIM risk levels.",
      zh: "查找接码、租号与短信服务避坑指南",
    },
    cta: { en: "Check Guide", zh: "查找平台" },
    accent: "violet",
  },
];

export interface BinRecord {
  prefix: string;
  network: "Visa" | "Mastercard" | "Amex" | "Discover";
  type: "Debit" | "Credit" | "Prepaid";
  tier: string;
  issuer: string;
  country: string;
  countryCode: string;
  currency: string;
  aiNote: Record<Locale, string>;
}

export const BIN_SAMPLE_DB: BinRecord[] = [
  {
    prefix: "453201",
    network: "Visa",
    type: "Debit",
    tier: "Classic / Business",
    issuer: "Global Fintech Issuer (HK/SG)",
    country: "Hong Kong",
    countryCode: "HK",
    currency: "USD / HKD",
    aiNote: {
      en: "Commonly accepted on OpenAI & Claude when billing address matches HK/US region.",
      zh: "港卡段在账单地址匹配时对 OpenAI / Claude 通过率较高。",
    },
  },
  {
    prefix: "428837",
    network: "Visa",
    type: "Prepaid",
    tier: "Platinum Prepaid",
    issuer: "APAC Virtual Card Program",
    country: "Hong Kong",
    countryCode: "HK",
    currency: "USD",
    aiNote: {
      en: "Prepaid BIN: works well for Apple Pay / Alipay; Stripe may occasionally flag for high-risk SaaS.",
      zh: "预付卡段：绑定 Apple Pay 与支付宝顺畅，Stripe 个别高风控 SaaS 需注意账单地址一致。",
    },
  },
  {
    prefix: "491722",
    network: "Visa",
    type: "Debit",
    tier: "Infinite / Signature",
    issuer: "EEA Crypto-Backed Program",
    country: "Lithuania / EEA",
    countryCode: "LT",
    currency: "EUR / USD",
    aiNote: {
      en: "Debit BIN with strong 3DS support. High pass rate on Cursor, GitHub, Cloudflare, and OpenAI.",
      zh: "欧洲借记卡段，完整支持 3DS 验证，Cursor、GitHub、Cloudflare 及 OpenAI 通过率高。",
    },
  },
  {
    prefix: "400000",
    network: "Visa",
    type: "Debit",
    tier: "Traditional / Standard",
    issuer: "US Issuing Bank (Demo)",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    aiNote: {
      en: "US Debit BIN reference example. Native USD settlement avoids FX markups.",
      zh: "美区借记卡段示例，美元原币结算无 FX 损耗。",
    },
  },
  {
    prefix: "535599",
    network: "Mastercard",
    type: "Debit",
    tier: "World Elite",
    issuer: "EU / UK Fintech Program",
    country: "United Kingdom",
    countryCode: "GB",
    currency: "GBP / USD",
    aiNote: {
      en: "High-trust World Elite Debit BIN. Widely accepted for subscriptions and travel.",
      zh: "高权重 World Elite 借记卡段，国际订阅与差旅接受度高。",
    },
  },
  {
    prefix: "558732",
    network: "Mastercard",
    type: "Prepaid",
    tier: "Virtual Commercial",
    issuer: "Singapore Card Program",
    country: "Singapore",
    countryCode: "SG",
    currency: "USD / SGD",
    aiNote: {
      en: "Commercial prepaid BIN: ideal for ad spend and cloud SaaS; verify 3DS SMS delivery.",
      zh: "新加坡商业预付卡段：适合云服务与广告投放，注意确保 3DS 验证可接收。",
    },
  },
  {
    prefix: "524098",
    network: "Mastercard",
    type: "Debit",
    tier: "Standard Debit",
    issuer: "Global Stablecoin Program",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    aiNote: {
      en: "US-issued Mastercard Debit; supports recurring USD SaaS billing without FX fees.",
      zh: "美区 Mastercard 借记卡段，支持美元 SaaS 自动续费。",
    },
  },
  {
    prefix: "542418",
    network: "Mastercard",
    type: "Credit",
    tier: "World Mastercard",
    issuer: "US Credit Issuer (Demo)",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    aiNote: {
      en: "Credit BIN reference example: highest merchant acceptance including hotels & car rentals.",
      zh: "信用卡段示例：酒店预授权与租车等全场景接受度最高。",
    },
  },
  {
    prefix: "378282",
    network: "Amex",
    type: "Credit",
    tier: "Platinum / Gold",
    issuer: "American Express (Demo)",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    aiNote: {
      en: "Amex reference BIN. Great for US SaaS; lower acceptance at small overseas offline merchants.",
      zh: "运通卡段示例，美区 SaaS 友好，境外小商户接受度相对低于 Visa/Mastercard。",
    },
  },
  {
    prefix: "601100",
    network: "Discover",
    type: "Credit",
    tier: "Discover It (Demo)",
    issuer: "Discover Bank",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    aiNote: {
      en: "Discover reference BIN. Primarily US domestic acceptance.",
      zh: "Discover 卡段示例，主要适用于美国本土商户。",
    },
  },
];

export interface PoaDocItem {
  id: string;
  accepted: "high" | "medium" | "rejected";
  title: Record<Locale, string>;
  freshness: Record<Locale, string>;
  note: Record<Locale, string>;
}

export const POA_DOCUMENTS: PoaDocItem[] = [
  {
    id: "bank-statement",
    accepted: "high",
    title: { en: "Bank Account Statement", zh: "银行账单（结单）" },
    freshness: { en: "Within 90 days", zh: "90 天内" },
    note: {
      en: "Must show full legal name, residential address, bank logo, and issue date. Original PDF downloads work best.",
      zh: "需包含完整姓名、居住地址、银行抬头与账单日期，建议直接上传官方导出的原始 PDF。",
    },
  },
  {
    id: "utility-bill",
    accepted: "high",
    title: { en: "Electricity / Water / Gas Bill", zh: "水 / 电 / 燃气账单" },
    freshness: { en: "Within 90 days", zh: "90 天内" },
    note: {
      en: "Universally accepted across EEA, UK, HK, and SG fintech issuers. Ensure address matches KYC profile exactly.",
      zh: "欧洲、英国、香港及新加坡发卡方普遍认可度最高的地址证明材料，地址需与填写信息完全一致。",
    },
  },
  {
    id: "gov-tax",
    accepted: "high",
    title: { en: "Government / Tax / Council Letter", zh: "政府税单 / 市政信件" },
    freshness: { en: "Within 6–12 months", zh: "6–12 个月内" },
    note: {
      en: "Official correspondence from tax authorities, immigration, or local municipalities carries highest trust.",
      zh: "税务局、市政厅或政府机构出具的正式信件，审核通过率最高。",
    },
  },
  {
    id: "broadband-bill",
    accepted: "medium",
    title: { en: "Home Broadband / Fixed-Line Bill", zh: "宽带 / 固话账单" },
    freshness: { en: "Within 90 days", zh: "90 天内" },
    note: {
      en: "Accepted by most issuers if it includes a physical installation address. Prepaid mobile plans are often rejected.",
      zh: "包含实体安装地址的家宽账单通常可用；预付费手机账单经常被拒。",
    },
  },
  {
    id: "credit-card-stmt",
    accepted: "medium",
    title: { en: "Credit Card Monthly Statement", zh: "信用卡电子账单" },
    freshness: { en: "Within 90 days", zh: "90 天内" },
    note: {
      en: "Accepted if issued by a regulated bank with visible residential address and logo; never crop borders.",
      zh: "持牌银行出具且完整展示地址与抬头的账单一般可用，切勿裁剪四角边框。",
    },
  },
  {
    id: "parcel-invoice",
    accepted: "rejected",
    title: { en: "E-commerce / Delivery Receipts", zh: "电商订单 / 快递小票" },
    freshness: { en: "Not accepted", zh: "不可用" },
    note: {
      en: "Shipping labels and retail receipts are rejected by regulated financial KYC checks.",
      zh: "购物订单、外卖小票和快递面单无法通过正规金融 KYC 审核。",
    },
  },
  {
    id: "edited-screenshot",
    accepted: "rejected",
    title: { en: "Cropped Screenshots / Edited PDFs", zh: "截图裁剪 / 二次编辑 PDF" },
    freshness: { en: "Instant reject / ban risk", zh: "秒拒且可能封号" },
    note: {
      en: "Automated KYC scanners detect metadata tampering and missing corners—always upload unedited originals.",
      zh: "自动化风控系统会校验 PDF 元数据与边框完整性，严禁修改或过度裁剪。",
    },
  },
];

export interface SimOption {
  id: string;
  country: Record<Locale, string>;
  region: "HK" | "UK" | "US" | "SG" | "JP" | "Global";
  carrier: string;
  format: "eSIM + Physical" | "eSIM" | "Physical SIM";
  monthlyCost: Record<Locale, string>;
  roamingSms: Record<Locale, string>;
  kycLevel: Record<Locale, string>;
  bestFor: Record<Locale, string>;
}

export const OVERSEAS_SIMS: SimOption[] = [
  {
    id: "hk-clubsim",
    country: { en: "Hong Kong", zh: "中国香港" },
    region: "HK",
    carrier: "Club Sim (HKT)",
    format: "eSIM + Physical",
    monthlyCost: { en: "~$1–$3/yr keep-alive", zh: "低至约 HK$6/年保号" },
    roamingSms: { en: "Free incoming SMS globally", zh: "全球免费收短信" },
    kycLevel: { en: "Passport / Real-name", zh: "需实名（护照/通行证）" },
    bestFor: {
      en: "HK bank OTPs, global fintech & crypto apps",
      zh: "港卡/港银收码、长期低成本保号",
    },
  },
  {
    id: "uk-giffgaff",
    country: { en: "United Kingdom", zh: "英国" },
    region: "UK",
    carrier: "giffgaff (O2)",
    format: "eSIM + Physical",
    monthlyCost: { en: "~£10 top-up / 6mo activity", zh: "每 6 个月发一条短信保号" },
    roamingSms: { en: "Free incoming SMS worldwide", zh: "全球免费收短信" },
    kycLevel: { en: "No ID required for prepaid", zh: "预付费免实名" },
    bestFor: {
      en: "Global OTPs, Telegram, EU/UK fintech registration",
      zh: "英区/全球金融 App 收码、零月租保号",
    },
  },
  {
    id: "us-tello",
    country: { en: "United States", zh: "美国" },
    region: "US",
    carrier: "Tello (T-Mobile)",
    format: "eSIM",
    monthlyCost: { en: "$5/mo base plan", zh: "$5/月起" },
    roamingSms: { en: "Wi-Fi Calling SMS worldwide", zh: "Wi-Fi Calling 全球收发短信" },
    kycLevel: { en: "Email + Payment card", zh: "邮箱 + 支付卡开通" },
    bestFor: {
      en: "US banks, ChatGPT/OpenAI, PayPal US, Stripe",
      zh: "美区银行、PayPal、OpenAI 与美区服务",
    },
  },
  {
    id: "us-ultramobile",
    country: { en: "United States", zh: "美国" },
    region: "US",
    carrier: "Ultra Mobile PayGo",
    format: "eSIM + Physical",
    monthlyCost: { en: "$3/mo PayGo", zh: "$3/月（含 100 条短信）" },
    roamingSms: { en: "Wi-Fi Calling + roaming", zh: "支持 Wi-Fi Calling 与漫游" },
    kycLevel: { en: "Standard activation", zh: "常规激活" },
    bestFor: {
      en: "Lowest-cost real US mobile number (non-VoIP)",
      zh: "低成本真实美国实体号段（非 VoIP）",
    },
  },
  {
    id: "sg-singtel",
    country: { en: "Singapore", zh: "新加坡" },
    region: "SG",
    carrier: "Singtel / StarHub hi!Tourist",
    format: "eSIM + Physical",
    monthlyCost: { en: "~S$10–S$15/cycle", zh: "约 S$10–15/周期" },
    roamingSms: { en: "Check roaming pack", zh: "需留意漫游保号套餐" },
    kycLevel: { en: "Passport required", zh: "需护照实名" },
    bestFor: {
      en: "SG fintech accounts & SEA travel",
      zh: "新加坡金融账户与东南亚差旅",
    },
  },
  {
    id: "jp-povo",
    country: { en: "Japan", zh: "日本" },
    region: "JP",
    carrier: "povo 2.0 (au)",
    format: "eSIM",
    monthlyCost: { en: "¥0 base (buy 1 topping / 180d)", zh: "¥0 月租（180 天买一次流量包）" },
    roamingSms: { en: "Free incoming SMS", zh: "支持免费接收漫游短信" },
    kycLevel: { en: "JP Residence Card / eKYC", zh: "需日本在留卡/驾照 eKYC" },
    bestFor: {
      en: "Japan residents needing zero-fee local SMS",
      zh: "日本常驻用户零月租本地号",
    },
  },
  {
    id: "global-esim-data",
    country: { en: "Global (Data Only)", zh: "全球（纯流量）" },
    region: "Global",
    carrier: "Regional Travel eSIMs",
    format: "eSIM",
    monthlyCost: { en: "Pay-per-GB ($2–$8/GB)", zh: "按流量计费（约 $2–$8/GB）" },
    roamingSms: { en: "No phone number / SMS", zh: "无手机号，不可收短信" },
    kycLevel: { en: "Email only", zh: "仅需邮箱" },
    bestFor: {
      en: "Travel data paired with a dedicated SMS eSIM",
      zh: "出境上网搭档（配合保号收码卡使用）",
    },
  },
];

export interface SmsOptionType {
  id: string;
  risk: "low" | "medium" | "high";
  title: Record<Locale, string>;
  cost: Record<Locale, string>;
  permanence: Record<Locale, string>;
  verdict: Record<Locale, string>;
  suitableFor: Record<Locale, string[]>;
  avoidFor: Record<Locale, string[]>;
}

export const SMS_GUIDE_OPTIONS: SmsOptionType[] = [
  {
    id: "carrier-esim",
    risk: "low",
    title: {
      en: "Dedicated Carrier SIM / eSIM (Recommended)",
      zh: "实体 / eSIM 运营商专属号（强烈推荐）",
    },
    cost: { en: "$0–$5/mo", zh: "$0–$5/月（如 giffgaff / Tello / Club Sim）" },
    permanence: { en: "Long-term personal ownership", zh: "长期独占拥有" },
    verdict: {
      en: "Highest security and OTP pass rate. Numbers are real mobile prefixes (non-VoIP) and cannot be recycled to strangers.",
      zh: "安全性与通过率最高。真实移动号段（非 VoIP），支持长期收 3DS 与风控二次验证，绝不会被回收撞号。",
    },
    suitableFor: {
      en: ["Crypto Cards & Banks", "3DS Payment OTPs", "ChatGPT / Claude / Apple ID"],
      zh: ["U 卡与银行开户", "3DS 刷卡验证码", "ChatGPT / Claude / Apple ID"],
    },
    avoidFor: {
      en: ["Disposable anonymous signups"],
      zh: ["纯一次性临时匿名测试"],
    },
  },
  {
    id: "rental-private",
    risk: "medium",
    title: {
      en: "Private Monthly Rental Number",
      zh: "独享月租 / 季租接码号",
    },
    cost: { en: "$5–$20/mo", zh: "约 $5–$20/月" },
    permanence: { en: "While subscription stays active", zh: "续费期间独享" },
    verdict: {
      en: "Usable for non-financial SaaS trials if non-VoIP. Risk of permanent account lockout if the rental expires.",
      zh: "若为真实非 VoIP 号段可用于一般 SaaS 注册，但一旦忘续费或平台停服将永久丢失账户找回权。",
    },
    suitableFor: {
      en: ["Secondary SaaS accounts", "Short-term regional testing"],
      zh: ["次要 SaaS 工具账号", "短期地区功能测试"],
    },
    avoidFor: {
      en: ["Primary crypto card KYC", "Self-custody / exchange 2FA"],
      zh: ["主力 U 卡实名绑定", "交易所与大额资金 2FA"],
    },
  },
  {
    id: "voip-free",
    risk: "medium",
    title: {
      en: "VoIP Numbers (e.g. virtual cloud numbers)",
      zh: "虚拟 VoIP 网络号码",
    },
    cost: { en: "Free – $3/mo", zh: "免费 – $3/月" },
    permanence: { en: "Activity-dependent", zh: "需定期活跃保号" },
    verdict: {
      en: "Frequently blocked by strict fintech, OpenAI, and bank SMS gateways that detect VoIP carrier flags.",
      zh: "容易被银行、金融卡以及 OpenAI 的风控接口识别为 VoIP 虚拟号并直接拒发验证码。",
    },
    suitableFor: {
      en: ["Voice calls", "Low-risk newsletters / forums"],
      zh: ["语音通话", "低风控社区/资讯订阅"],
    },
    avoidFor: {
      en: ["OpenAI / Claude signup", "Bank & card 3DS verification"],
      zh: ["OpenAI / Claude 新号注册", "银行与卡组织 3DS 验证"],
    },
  },
  {
    id: "temp-public",
    risk: "high",
    title: {
      en: "One-Time / Public Shared SMS Platforms",
      zh: "一次性共享接码平台（高危）",
    },
    cost: { en: "$0.10 – $2 / code", zh: "约 $0.10 – $2 / 次" },
    permanence: { en: "Minutes only (shared/recycled)", zh: "仅数分钟（公共/循环回收）" },
    verdict: {
      en: "Never link temporary shared numbers to any financial product, U-card, or paid subscription—anyone can reset your password later.",
      zh: "严禁用于任何金融产品、U 卡或付费订阅账号。号码会被二次分配给他人，随时面临被撞库找回密码或冻结风险。",
    },
    suitableFor: {
      en: ["None for financial or paid accounts"],
      zh: ["不推荐用于任何涉及资金或长期使用的账号"],
    },
    avoidFor: {
      en: ["All crypto cards", "All paid AI subscriptions", "Email & 2FA"],
      zh: ["所有 U 卡与钱包", "所有付费 AI 订阅", "主邮箱与二次验证"],
    },
  },
];
