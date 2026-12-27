import type { CryptoCard, ScenarioDefinition } from "@/types/card";
import { EXTRA_CRYPTO_CARDS } from "./cards-extra";
import { WAVE2_CRYPTO_CARDS } from "./cards-wave2";
import { WAVE3_CRYPTO_CARDS } from "./cards-wave3";
import { WAVE4_CRYPTO_CARDS } from "./cards-wave4";
import { WAVE5_CRYPTO_CARDS } from "./cards-wave5";
import { WAVE6_CRYPTO_CARDS } from "./cards-wave6";
import { WAVE7_CRYPTO_CARDS } from "./cards-wave7";
import { WAVE8_CRYPTO_CARDS } from "./cards-wave8";
import { WAVE9_CRYPTO_CARDS } from "./cards-wave9";
import { WAVE10_CRYPTO_CARDS } from "./cards-wave10";
import { WAVE11_CRYPTO_CARDS } from "./cards-wave11";

export const SCENARIOS: ScenarioDefinition[] = [
  {
    slug: "ai-subscriptions",
    title: {
      en: "Best Crypto Cards for ChatGPT, Claude & Developer SaaS (2026)",
      zh: "2026 最适合订阅 ChatGPT、Claude 与海外 SaaS 的加密卡 / U 卡",
    },
    shortLabel: {
      en: "AI & SaaS Billing",
      zh: "AI 订阅扣费",
    },
    description: {
      en: "Cards with reliable USD billing, high Stripe/OpenAI pass rates, and low or zero USD conversion friction for ChatGPT Plus, Claude Pro, Cursor, GitHub, and Vercel.",
      zh: "聚焦美元结算稳定、Stripe/OpenAI 过卡率高、低美元扣款损耗的卡片，覆盖 ChatGPT、Claude、Cursor、GitHub 与 Vercel 订阅。",
    },
    editorialTip: {
      en: "Tip: For pure USD SaaS subscriptions, prioritize 0% USD FX + 0% crypto conversion cards (like ether.fi Cash, KAST, or Bleap) over 1%-conversion prepaid cards—it saves 1%–2.2% on every single renewal.",
      zh: "实测建议：纯美元 AI/SaaS 扣费优先选美元 0% 换汇且 0% 兑换费的卡（如 ether.fi Cash、KAST、Bleap），相比每次扣 1% 兑换费的传统预付 U 卡，长期能省下 1%–2.2% 的纯损耗。",
    },
  },
  {
    slug: "high-cashback",
    title: {
      en: "Highest Real Cashback Crypto Cards (After Fees & Caps)",
      zh: "扣除损耗后真实返现最高的加密卡排行",
    },
    shortLabel: {
      en: "High Cashback",
      zh: "高返现神卡",
    },
    description: {
      en: "Ranked by net yield after conversion spreads and monthly reward ceilings—not marketing headlines.",
      zh: "拒绝只看“最高 10%”噱头，按扣除兑换点差与月度返现封顶后的真实净收益率筛选。",
    },
    editorialTip: {
      en: "Watch the monthly cap: A 3% card capped at $2,000/mo spend ($60/mo back) beats a 10% VIP card that requires $25,000/mo spend or caps entry users at $5/mo.",
      zh: "注意月返现上限：基础档 3% 返现且月消费额度 $2,000（月返 $60）的卡，远胜于宣传 10% 但入门档每月封顶 $5 的卡。",
    },
  },
  {
    slug: "zero-fx-travel",
    title: {
      en: "Best Low-FX Crypto Cards for Global Travel & Multi-Currency Spend",
      zh: "境外旅行与多币种消费低换汇加密卡推荐",
    },
    shortLabel: {
      en: "Low-FX Travel",
      zh: "低换汇旅行",
    },
    description: {
      en: "Minimize foreign-exchange markups when spending in EUR, JPY, GBP, or local currencies abroad, with Apple Pay and ATM withdrawal support.",
      zh: "面向海外差旅与多币种消费，筛选低非美换汇费、支持 Apple Pay 拍卡及合理 ATM 取现额度的加密卡。",
    },
    editorialTip: {
      en: "Always check both conversion fee AND non-USD FX fee. RedotPay's 1% + 1.2% stacks to 2.2% on non-USD spend, whereas Bleap, Lava, and Crypto.com Pro charge 0% FX.",
      zh: "境外刷非美元一定要叠加看“加密兑换费 + 非美 FX 费”。例如 1% 兑换费 + 1.2% 外币费实际高达 2.2%，而 Bleap、Lava、Crypto.com Pro 均为 0% 外币换汇。",
    },
  },
  {
    slug: "self-custody",
    title: {
      en: "Best Self-Custodial Crypto Cards (Keep Control of Your Keys)",
      zh: "链上自托管加密卡精选（无需把币存进中心化平台）",
    },
    shortLabel: {
      en: "Self-Custody",
      zh: "链上自托管",
    },
    description: {
      en: "Spend directly from smart vaults or non-custodial wallets without handing custody of your stablecoins to an exchange.",
      zh: "通过智能合约金库或非托管钱包直接扣款消费，降低中心化小卡商跑路或冻结资金的对手方风险。",
    },
    editorialTip: {
      en: "Self-custodial cards still require KYC with the card issuer to comply with Visa/Mastercard rules, but your unspent balance stays in your on-chain vault or wallet until swipe.",
      zh: "提示：自托管卡同样需要完成 Visa/Mastercard 发卡行要求的 KYC，但未消费的资金保留在你的链上金库或钱包里，刷卡时实时结算。",
    },
  },
  {
    slug: "cn-friendly",
    title: {
      en: "Crypto Cards Accessible with Passport / APAC / Overseas Proof",
      zh: "CN 护照 / 亚太及海外居住证明可申请的加密卡清单",
    },
    shortLabel: {
      en: "CN / APAC Friendly",
      zh: "CN 身份/护照友好",
    },
    description: {
      en: "Transparent breakdown of regional KYC requirements, passport support, and mainland China restrictions so you do not waste issuance fees.",
      zh: "清晰标注各卡对 CN 护照、海外地址证明及亚太居留的真实审核门槛，避免盲目充值开卡被卡 KYC。",
    },
    editorialTip: {
      en: "Compliance policies shift rapidly. Several major issuers restrict mainland China residency while remaining open to overseas residents, APAC permits, or Swiss Fiat24 onboarding.",
      zh: "合规政策变动极快：多家头部发卡方已限制中国大陆常驻地址，但 SafePal（Fiat24）、PokePay、YPT Card 或持海外地址证明申请的全球卡依然可用。充值前务必先过 KYC。",
    },
  },
];

const CORE_CRYPTO_CARDS: CryptoCard[] = [
  {
    slug: "etherfi-cash",
    pricingUrl: "https://help.ether.fi/en/articles/833743-why-is-there-a-10-fee-for-my-virtual-cash-card",
    name: "ether.fi Cash",
    issuer: "ether.fi",
    network: "Visa",
    cardType: "credit",
    custody: "self-custody",
    status: "active",
    verifiedAt: "2026-12-20",
    monthlyVolumeUsd: 149_100_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #0F172A 0%, #312E81 52%, #5B21B6 100%)",
      accent: "#818CF8",
      textTone: "light",
      chipStyle: "silver",
      tierLabel: "CORE / LUXE",
      pattern: "rings",
      last4: "4829",
      monogram: "EF",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: 50,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0,
      fxUsdPct: 0,
      fxNonUsdPct: 1.5,
      atmFeeNote: {
        en: "Up to 10 free ATM withdrawals/mo on Core ($5k/tx limit)",
        zh: "Core 档每月最多 10 次免费 ATM 取现（单笔上限 $5,000）",
      },
    },
    rewards: {
      baseCashbackPct: 3.0,
      maxCashbackPct: 4.0,
      monthlyCapUsd: 60,
      rewardToken: "ETHFI",
      note: {
        en: "Core (Free): 3% on first $2,000/mo ($60 cap), then 1% up to $3,000, 0.5% above. Paid in ETHFI after 7-day lock. Luxe ($199/yr) raises 3% band to $10,000/mo.",
        zh: "免费 Core 档每月前 $2,000 消费享 3% 返现（封顶 $60），$2k–$3k 返 1%，超出返 0.5%；以 ETHFI 发放（锁仓 7 天）。Luxe（$199/年）将 3% 额度提至 $10,000/月。",
      },
    },
    eligibility: {
      cnEligibility: "passport-only",
      cnKycNote: {
        en: "Requires eligible residency KYC; USD/EUR/CHF spenders & overseas residents supported.",
        zh: "需符合支持地区居留 KYC，支持海外居住证明/合规地区用户，中国大陆常驻地址受限。",
      },
      regionsCount: 70,
      regionSummary: {
        en: "US, EU, UK, Taiwan & select APAC/global regions",
        zh: "美国、欧洲、英国、中国台湾及部分亚太/全球地区",
      },
      usSupported: true,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "partial",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["USDC", "USDT", "weETH", "ETH", "EURC"],
    summary: {
      en: "The standout non-custodial Visa card of late 2026: 3% cashback on the first $2,000/mo for free, 0% FX on USD/EUR/CHF, and optional borrow-against-collateral mode.",
      zh: "2026 年综合实力最强的链上自托管 Visa 卡：免费档每月前 $2,000 享 3% 返现，美元/欧元/瑞郎 0% 换汇费，支持直接消费或质押借贷消费。",
    },
    pros: {
      en: [
        "3% base cashback on free Core tier up to $2,000/mo spend ($60/mo real value)",
        "Non-custodial ether.fi Vault architecture with Turnkey TEE security",
        "0% FX on USD, EUR, and CHF purchases; tested smoothly on Cloudflare & AI SaaS",
        "Up to 10 free ATM withdrawals per month even on Core tier",
      ],
      zh: [
        "免费 Core 档每月前 $2,000 享 3% 返现（实打实 $60/月），门槛极低",
        "非托管 Vault 金库架构，未花掉的资产保留在链上",
        "美元、欧元、瑞郎消费 0% 换汇费，Cloudflare / AI 订阅实测顺畅",
        "即使免费档也提供每月最高 10 次免费 ATM 取现",
      ],
    },
    gotchas: {
      en: [
        "Non-USD/EUR/CHF currencies carry ~1.5% FX markup on Core (1% base + 0.5% Core)",
        "Cashback is paid in ETHFI token with a 7-day unlock period (price fluctuates)",
        "Borrow mode introduces collateral liquidation risk if crypto drops sharply",
      ],
      zh: [
        "美元/欧元/瑞郎以外的货币在 Core 档约有 1.5% 换汇成本（1% 基础 + 0.5% 加点）",
        "返现以 ETHFI 代币发放且需 7 天解锁，存在币价波动",
        "开启 Borrow 借贷模式需注意抵押品清算风险",
      ],
    },
    scenarios: ["ai-subscriptions", "high-cashback", "zero-fx-travel", "self-custody"],
  },
  {
    slug: "redotpay",
    pricingUrl: "https://helpcenter.redotpay.com/en/articles/10566200-are-there-any-fees-for-getting-a-card",
    name: "RedotPay Card",
    issuer: "RedotPay",
    network: "Visa",
    cardType: "prepaid",
    custody: "custodial",
    status: "active",
    verifiedAt: "2026-12-20",
    monthlyVolumeUsd: 414_000_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #9F1239 0%, #BE123C 45%, #18181B 100%)",
      accent: "#FB7185",
      textTone: "light",
      chipStyle: "gold",
      tierLabel: "GLOBAL VISA",
      pattern: "waves",
      last4: "9042",
      monogram: "RP",
    },
    fees: {
      virtualIssuanceUsd: 10,
      physicalIssuanceUsd: 100,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 1.0,
      fxUsdPct: 0,
      fxNonUsdPct: 1.2,
      atmFeeNote: {
        en: "2% up to $10,000/mo, 3% above (Annual Pro waives up to $1,000/mo)",
        zh: "每月 $10,000 以内收 2%，超出 3%（Pro 年费版免前 $1,000/月）",
      },
    },
    rewards: {
      baseCashbackPct: 0,
      maxCashbackPct: 3.0,
      monthlyCapUsd: 18,
      rewardToken: "USDs",
      note: {
        en: "Standard card has 0% cashback. RedotPay Pro ($12.90/mo or $129/yr) unlocks 3% on Apple/Google Pay capped at $18/mo in expiring USDs credits.",
        zh: "标准卡无返现。开通 RedotPay Pro（$12.9/月或 $129/年）后，Apple/Google Pay 享 3% 返现，月上限 $18（以 30 天有效期的 USDs 抵扣金发放）。",
      },
    },
    eligibility: {
      cnEligibility: "restricted",
      cnKycNote: {
        en: "100+ countries supported; excludes US, mainland China, Singapore, India, and Japan (winding down).",
        zh: "覆盖 100+ 国家/地区；官方政策不支持美国、中国大陆、新加坡、印度及日本等地区。",
      },
      regionsCount: 100,
      regionSummary: {
        en: "100+ countries (Hong Kong, SE Asia, LATAM, Europe; no US/Mainland CN)",
        zh: "覆盖 100+ 国家/地区（香港、东南亚、拉美、欧洲等；不含美/中大陆）",
      },
      usSupported: false,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "verified",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["USDT", "USDC", "BTC", "ETH", "SOL", "BNB", "TRX", "SUI"],
    summary: {
      en: "The highest-volume crypto card globally ($414M/mo in Nov 2026). Super fast onboarding and broad Apple/Google Pay compatibility, though layered 1%–2.2% fees make it pricey for heavy non-USD spend.",
      zh: "全球消费体量最大的加密卡（2026 年 11 月达 4.14 亿美元）。开卡流畅、Apple Pay 与主流 AI 订阅兼容性极佳，但 1% 兑换费 + 1.2% 非美换汇费叠加后损耗偏高。",
    },
    pros: {
      en: [
        "Highest real-world adoption ($414M monthly volume) and proven merchant acceptance",
        "Supports 12+ major cryptos including USDT, USDC, BTC, ETH, SOL, and TRX",
        "No monthly, annual, or inactivity fee on standard virtual card ($10 one-time)",
        "Seamless Apple Pay, Google Pay, and wide online subscription support",
      ],
      zh: [
        "全球交易规模第一（月消费超 4.14 亿美元），商户接受度经过大规模验证",
        "支持 USDT、USDC、BTC、ETH、SOL、TRX 等十余种主流资产直充",
        "标准卡无月费、年费或闲置费（虚拟卡一次性 $10）",
        "Apple Pay / Google Pay 及海外 AI 订阅兼容性表现稳定",
      ],
    },
    gotchas: {
      en: [
        "1% crypto conversion fee on every purchase + 1.2% FX outside USD (= 2.2% combined)",
        "$100 physical card fee is steep unless waived via Pro annual plan",
        "0% cashback on standard card; Pro cashback expires in 30 days and caps at $18/mo",
        "Declined payments cost $0.50 each after 3 free/month; small <$1 charges cost $0.20 after 5/mo",
      ],
      zh: [
        "每笔消费收 1% 加密兑换费，非美元再加 1.2% 换汇费（合计 2.2%）",
        "实体卡开卡费高达 $100（除非买 $129/年 Pro 抵免一次）",
        "标准卡无返现，Pro 返现每月仅封顶 $18 且 30 天过期不可提现",
        "每月超过 3 次拒付收 $0.50/次，小额（≤$1）超 5 次收 $0.20/次",
      ],
    },
    scenarios: ["ai-subscriptions"],
  },
  {
    slug: "kast-card",
    pricingUrl: "https://concierge.kast.xyz/hc/en-us/articles/9850062738703-What-Are-the-Fees-and-Conditions-for-KAST-Cards-and-Accounts",
    name: "KAST Card",
    issuer: "KAST",
    network: "Visa",
    cardType: "debit",
    custody: "hybrid",
    status: "active",
    verifiedAt: "2026-12-20",
    monthlyVolumeUsd: 118_100_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #18181B 0%, #262626 48%, #064E3B 100%)",
      accent: "#34D399",
      textTone: "light",
      chipStyle: "silver",
      tierLabel: "STANDARD / METAL",
      pattern: "metallic",
      last4: "6183",
      monogram: "KS",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: 40,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0,
      fxUsdPct: 0,
      fxNonUsdPct: 1.25,
      atmFeeNote: {
        en: "$3 + 2% per ATM withdrawal (+ FX if non-USD)",
        zh: "ATM 取现 $3 + 2%（非美元另计换汇费）",
      },
    },
    rewards: {
      baseCashbackPct: 1.5,
      maxCashbackPct: 3.0,
      monthlyCapUsd: 30,
      rewardToken: "USD",
      note: {
        en: "Standard: 1.5% flat cashback in USD on first $2,000/mo ($30 cap). Top tiers scale up to 3% cashback ($1,200/mo cap) plus KAST Earn vaults.",
        zh: "标准免费档：美元消费享 1.5% 现金返现（每月前 $2,000，封顶 $30/月）；高阶会员最高 3% 返现（月上限 $1,200），并可搭配 Earn 理财生息。",
      },
    },
    eligibility: {
      cnEligibility: "passport-only",
      cnKycNote: {
        en: "Wide global coverage with passport KYC; check live residency list in-app.",
        zh: "支持全球多国护照 KYC，对海外/亚太用户较友好，具体居住地以 App 内实时名单为准。",
      },
      regionsCount: 110,
      regionSummary: {
        en: "110+ countries across APAC, Americas, Europe & MENA",
        zh: "覆盖亚太、美洲、欧洲及中东 110+ 国家/地区",
      },
      usSupported: true,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "partial",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["USDC", "USDT", "SOL", "BTC", "ETH"],
    summary: {
      en: "Fast-growing neobank-style Visa card ($118M/mo spend) with 0% USD spending fees, flat 1.5% USD cashback on the free tier, and sleek metal upgrades.",
      zh: "增长极快的新银行风格 Visa 加密卡（月消费 1.18 亿美元）：免费档即享 0% 美元消费费 + 1.5% 美元现金返现，无复杂锁币要求。",
    },
    pros: {
      en: [
        "0% conversion and 0% FX fee on USD spending (ideal for SaaS & AI bills)",
        "1.5% cashback paid in USD—no volatile token exposure",
        "First two virtual cards free with $0 annual fee on Standard",
        "Strong $118M/mo active usage and high-tier metal options",
      ],
      zh: [
        "美元消费 0% 兑换费 + 0% 换汇费，非常契合 AI 与美区 SaaS 账单",
        "1.5% 返现直接以美元结算，没有平台币下跌风险",
        "标准档免年费，且免费开前两张虚拟卡",
        "月消费超 1.18 亿美元，生态活跃且可选金属实体卡",
      ],
    },
    gotchas: {
      en: [
        "Non-USD purchases incur 0.5%–1.75% FX; small non-USD tx under $25 add $0.10",
        "ATM withdrawals are pricey ($3 + 2%)",
        "Standard cashback caps at $30/month ($2,000 spend)",
      ],
      zh: [
        "非美元消费收 0.5%–1.75% 换汇费，低于 $25 的外币小额交易另加 $0.10",
        "ATM 取现费较高（$3 + 2%）",
        "免费标准档月返现上限为 $30（对应 $2,000 月消费）",
      ],
    },
    scenarios: ["ai-subscriptions", "high-cashback", "cn-friendly"],
  },
  {
    slug: "bybit-card",
    pricingUrl: "https://www.bybit.com/en/help-center/article/Fees-and-Spending-Limits-Bybit-Card",
    name: "Bybit Card",
    issuer: "Bybit",
    network: "Mastercard",
    cardType: "debit",
    custody: "custodial",
    status: "active",
    verifiedAt: "2026-12-20",
    monthlyVolumeUsd: 85_000_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #18181B 0%, #78350F 55%, #EA580C 100%)",
      accent: "#F59E0B",
      textTone: "light",
      chipStyle: "gold",
      tierLabel: "MASTERCARD",
      pattern: "grid",
      last4: "3319",
      monogram: "BY",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: 5,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0.9,
      fxUsdPct: 0,
      fxNonUsdPct: 0.5,
      atmFeeNote: {
        en: "First $100–$200/mo free (varies by region), then 2%",
        zh: "每月前 $100–$200 免费取现（因地区而异），超出部分收 2%",
      },
    },
    rewards: {
      baseCashbackPct: 2.0,
      maxCashbackPct: 10.0,
      monthlyCapUsd: 5,
      rewardToken: "Points / USDT",
      note: {
        en: "Base Tier 1 offers 2% cashback capped at $5/mo ($250 spend). VIP tiers scale up to 10% ($600/mo cap). Since Oct 2026, only crypto-funded spend earns cashback.",
        zh: "基础 1 级享 2% 返现但月上限仅 $5（仅覆盖 $250 消费）；高阶 VIP 最高可达 10%（上限 $600/月）。2026 年 10 月起仅加密货币扣款计返现。",
      },
    },
    eligibility: {
      cnEligibility: "passport-only",
      cnKycNote: {
        en: "Available in EEA, APAC, LATAM & MENA; requires non-restricted residency proof (no US/UK/Mainland CN).",
        zh: "覆盖欧洲、亚太、拉美及中东多区；需合规地区居住证明，不支持美国、英国及中国大陆常驻。",
      },
      regionsCount: 65,
      regionSummary: {
        en: "EU/EEA, APAC (SG/AU/TW/SEA), LATAM & MENA",
        zh: "欧洲 EEA、亚太（新/澳/台/东南亚）、拉美与中东",
      },
      usSupported: false,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "verified",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["USDT", "USDC", "BTC", "ETH", "TON", "MNT"],
    summary: {
      en: "Zero annual fee Mastercard linked directly to your Bybit Funding Account. Excellent for active Bybit VIP traders; casual users should watch the $5/mo base cashback cap.",
      zh: "直连 Bybit 资金账户的免年费万事达卡。对 Bybit 活跃交易员/VIP 极其划算，但普通低频用户需注意入门档每月 $5 的返现封顶。",
    },
    pros: {
      en: [
        "$0 annual fee and instant free virtual Mastercard issuance",
        "Low 0.5% FX fee on Bybit EU and competitive ~0.9% crypto conversion",
        "VIP traders unlock 4%–10% cashback tiers without extra card spend",
        "Broad Apple Pay, Google Pay, and Alipay/WeChat Pay compatibility",
      ],
      zh: [
        "0 年费、虚拟卡免费秒开，直扣交易所余额无需额外转账",
        "外币换汇费低（欧区 0.5%），综合加密兑换费约 0.9%",
        "Bybit VIP 交易员可直接解锁 4%–10% 高返现档位",
        "支持 Apple Pay、Google Pay，且实测可绑微信/支付宝日常消费",
      ],
    },
    gotchas: {
      en: [
        "Entry Tier 1 cashback is capped at just $5/month ($250 spend)",
        "0.9% crypto conversion fee eats into returns on non-VIP spend",
        "Not available in the US, UK, or mainland China",
      ],
      zh: [
        "入门档返现每月仅封顶 $5（刷满 $250 即无返现）",
        "每笔加密货币消费收 0.9% 兑换费，普通用户净收益有限",
        "不支持美国、英国及中国大陆常驻身份",
      ],
    },
    scenarios: ["zero-fx-travel", "ai-subscriptions"],
  },
  {
    slug: "bitget-wallet-card",
    pricingUrl: "https://www.bitget.com/support/articles/12560603803519",
    name: "Bitget Wallet Card",
    issuer: "Bitget Wallet",
    network: "Visa",
    cardType: "debit",
    custody: "self-custody",
    status: "active",
    verifiedAt: "2026-12-19",
    monthlyVolumeUsd: 42_000_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #083344 0%, #0E7490 52%, #06B6D4 100%)",
      accent: "#22D3EE",
      textTone: "light",
      chipStyle: "silver",
      tierLabel: "WEB3 WALLET",
      pattern: "rings",
      last4: "7054",
      monogram: "BG",
    },
    fees: {
      virtualIssuanceUsd: 10,
      physicalIssuanceUsd: 25,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0.2,
      fxUsdPct: 0,
      fxNonUsdPct: 1.7,
      atmFeeNote: {
        en: "1% (min $5) on APAC physical card; up to $10k daily ATM limit",
        zh: "亚太实体卡 ATM 取现 1%（最低 $5），单日取现上限 $10,000",
      },
    },
    rewards: {
      baseCashbackPct: 2.0,
      maxCashbackPct: 3.0,
      monthlyCapUsd: 20,
      rewardToken: "BTC / Gold / USDC",
      note: {
        en: "0% fee on first 400 USDT/mo (APAC lifetime quota). Up to 2%–3% Assetback selectable in BTC, Gold, or USDC depending on regional program.",
        zh: "亚太版享终身每月前 400 USDT 消费 0 手续费；合格消费享 2%–3% Assetback（可自选 BTC、黄金或 USDC 返还，因地区版本而异）。",
      },
    },
    eligibility: {
      cnEligibility: "passport-only",
      cnKycNote: {
        en: "APAC card open to residents/citizens of JP, KR, TW, AU, SG, MY, TH, VN, PH with permit/address proof; EU/LATAM virtual Mastercard available.",
        zh: "亚太版支持日、韩、台、澳、马、泰、越、菲公民或持工作居留+地址证明居民；欧区与拉美提供虚拟万事达卡。",
      },
      regionsCount: 55,
      regionSummary: {
        en: "APAC (JP/KR/TW/AU/SEA), EU, LATAM & Africa",
        zh: "亚太（日/韩/台/澳/东南亚）、欧洲、拉美及非洲",
      },
      usSupported: false,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "partial",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "partial",
    },
    supportedAssets: ["USDC", "USDT", "BTC", "ETH", "SOL", "BGB"],
    summary: {
      en: "Wallet-native Visa/Mastercard from Bitget Wallet with 0% fees on your first 400 USDT/mo and customizable BTC/USDC Assetback rewards.",
      zh: "Bitget Wallet 原生推出的 Web3 钱包卡：亚太版每月前 400 USDT 消费免手续费，支持自选 BTC/黄金/USDC 形式返现。",
    },
    pros: {
      en: [
        "0% top-up, conversion & FX fee on first 400 USDT/mo (APAC)",
        "Choose your reward asset (BTC, tokenized gold, or USDC) monthly",
        "Direct integration with Bitget Wallet self-custody multi-chain balances",
        "High $50,000 daily spending limit on APAC physical tier",
      ],
      zh: [
        "亚太版每月前 400 USDT 消费 0 充值/兑换/换汇费，轻度订阅党极香",
        "每月可自由切换返现资产（BTC、黄金或 USDC）",
        "直接打通 Bitget Wallet 多链自托管钱包余额",
        "亚太实体卡单日消费额度高达 $50,000",
      ],
    },
    gotchas: {
      en: [
        "Above the 400 USDT free quota, non-USD provider fee jumps to 1.7%",
        "Regional programs vary sharply between APAC Visa and EU/LATAM Mastercard",
        "Physical card promo is $25; virtual activation can cost $10 after 72h window",
      ],
      zh: [
        "超出每月 400 USDT 免手续费额度后，非美消费费率升至 1.7%",
        "亚太版与欧区/拉美版的卡组织、费率和返现规则差异较大",
        "实体卡限时活动价 $25，虚拟卡超 72 小时激活收 $10",
      ],
    },
    scenarios: ["self-custody", "ai-subscriptions", "cn-friendly"],
  },
  {
    slug: "plasma-one",
    pricingUrl: "https://www.plasma.org/learn/plasma-one-memberships",
    name: "Plasma One",
    issuer: "Plasma",
    network: "Visa",
    cardType: "debit",
    custody: "self-custody",
    status: "active",
    verifiedAt: "2026-12-18",
    monthlyVolumeUsd: 37_200_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #052E16 0%, #15803D 52%, #22C55E 100%)",
      accent: "#4ADE80",
      textTone: "light",
      chipStyle: "silver",
      tierLabel: "GLOBAL 166",
      pattern: "waves",
      last4: "1660",
      monogram: "PL",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: 0,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0,
      fxUsdPct: 0,
      fxNonUsdPct: 1.0,
      atmFeeNote: {
        en: "Transparent published FX schedule; bank rails in 6 currencies",
        zh: "费率完全透明公开，内置 6 种法币银行入金通道",
      },
    },
    rewards: {
      baseCashbackPct: 1.0,
      maxCashbackPct: 2.0,
      monthlyCapUsd: 5,
      rewardToken: "XPL",
      note: {
        en: "Standard (Free): 1% on first $500/mo in XPL + Earn yield. Premium ($600/yr or lock 40k XPL): 2% cashback + 0% FX across 166 countries.",
        zh: "标准免费档：每月前 $500 享 1% XPL 返现并支持余额生息；Premium 档（$600/年或锁仓 4 万 XPL）享 2% 返现 + 全球 166 国 0% 换汇。",
      },
    },
    eligibility: {
      cnEligibility: "passport-only",
      cnKycNote: {
        en: "Broadest global reach (166 countries) with multi-currency account support.",
        zh: "全球覆盖极广（166 个国家/地区），支持多币种账户与海外合规身份申请。",
      },
      regionsCount: 166,
      regionSummary: {
        en: "166 countries worldwide + 6 fiat bank deposit currencies",
        zh: "全球 166 个国家/地区 + 6 种法币银行账户入金",
      },
      usSupported: true,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "partial",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["USDT", "USDC", "USD", "EUR", "GBP"],
    summary: {
      en: "Ultra-transparent self-custodial Visa across 166 countries with zero hidden conversion spreads, 6-currency bank deposits, and optional 0% FX Premium tier.",
      zh: "覆盖 166 国的高透明度自托管 Visa 卡：无隐藏兑换点差，内置 6 币种银行通道与余额生息，适合厌恶隐形费率的全球用户。",
    },
    pros: {
      en: [
        "Available in 166 countries—one of the widest footprints in crypto cards",
        "Fully published FX & fee schedule with 0% USD spend fee",
        "Native bank deposits in 6 currencies plus yield via Plasma Earn",
        "Premium tier drops FX to 0% globally",
      ],
      zh: [
        "覆盖 166 个国家/地区，全球可用范围处于第一梯队",
        "费率透明无隐藏点差，美元消费 0% 费用",
        "自带 6 种法币银行入金通道，并支持 Earn 余额生息",
        "Premium 档全球消费 0% 换汇费",
      ],
    },
    gotchas: {
      en: [
        "Standard tier 1% cashback caps quickly at $500/mo spend ($5/mo)",
        "Premium tier costs $600/yr (only pays off for high-volume FX spenders)",
        "Rewards paid in XPL token rather than USD",
      ],
      zh: [
        "免费标准档 1% 返现仅覆盖每月前 $500 消费（月上限 $5）",
        "Premium 年费 $600 较高，仅适合大额外币消费用户",
        "返现以 XPL 代币发放",
      ],
    },
    scenarios: ["zero-fx-travel", "self-custody", "ai-subscriptions", "cn-friendly"],
  },
  {
    slug: "metamask-card",
    name: "MetaMask Card",
    issuer: "MetaMask / Baanx",
    network: "Mastercard",
    cardType: "debit",
    custody: "self-custody",
    status: "active",
    verifiedAt: "2026-12-18",
    monthlyVolumeUsd: 3_150_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #431407 0%, #C2410C 50%, #F97316 100%)",
      accent: "#FB923C",
      textTone: "light",
      chipStyle: "silver",
      tierLabel: "SELF-CUSTODY",
      pattern: "grid",
      last4: "2048",
      monogram: "MM",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: null,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0.5,
      fxUsdPct: 0,
      fxNonUsdPct: 1.0,
      atmFeeNote: {
        en: "Virtual-first debit card; physical rollout varies by region",
        zh: "主打虚拟卡在线与 Apple Pay 消费，实体卡视地区开放",
      },
    },
    rewards: {
      baseCashbackPct: 1.0,
      maxCashbackPct: 3.0,
      monthlyCapUsd: 100,
      rewardToken: "mUSD / USDC",
      note: {
        en: "Up to 3% cashback on eligible tiers + up to 4% variable APY on held mUSD balance inside MetaMask.",
        zh: "最高享 3% 消费返现，同时钱包内持有的 mUSD 余额可享最高约 4% 浮动年化收益。",
      },
    },
    eligibility: {
      cnEligibility: "not-supported",
      cnKycNote: {
        en: "Focused on US, EU, UK, Brazil, Mexico & Colombia; mainland China not supported.",
        zh: "主要面向美国、欧洲、英国及拉美部分国家，暂不支持中国大陆身份。",
      },
      regionsCount: 40,
      regionSummary: {
        en: "US, EU, UK, Brazil, Mexico, Colombia",
        zh: "美国、欧盟、英国、巴西、墨西哥、哥伦比亚",
      },
      usSupported: true,
      euSupported: true,
      apacSupported: false,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "untested",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["mUSD", "USDC", "USDT", "wETH"],
    summary: {
      en: "True self-custodial Mastercard directly inside MetaMask: spend mUSD/USDC from Linea while earning up to 4% APY on idle balances.",
      zh: "小狐狸钱包原生自托管万事达卡：直接从 Linea 链上钱包实时扣款，未消费的 mUSD 余额还能同步赚取约 4% 年化收益。",
    },
    pros: {
      en: [
        "100% self-custodial right inside your existing MetaMask wallet",
        "Zero annual fee and zero virtual card issuance fee",
        "Earn up to 4% variable APY on mUSD balance alongside card cashback",
      ],
      zh: [
        "直接内嵌在 MetaMask 中，资产完全链上自托管",
        "0 年费、0 虚拟卡开卡费",
        "刷卡返现的同时，闲置 mUSD 余额可享约 4% 浮动年化",
      ],
    },
    gotchas: {
      en: [
        "Requires holding assets on Linea / mUSD ecosystem",
        "Limited geographic rollout (no APAC / mainland China coverage yet)",
      ],
      zh: [
        "资金需放在 Linea 链 / mUSD 生态，有一定链生态绑定",
        "地区覆盖偏窄，尚未覆盖亚太及中国大陆",
      ],
    },
    scenarios: ["self-custody", "ai-subscriptions"],
  },
  {
    slug: "nexo-card",
    pricingUrl: "https://support.nexo.com/article/what-are-the-limits-and-fees-of-the-nexo-card",
    name: "Nexo Card",
    issuer: "Nexo",
    network: "Mastercard",
    cardType: "credit",
    custody: "custodial",
    status: "active",
    verifiedAt: "2026-12-20",
    monthlyVolumeUsd: 36_700_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #0284C7 100%)",
      accent: "#60A5FA",
      textTone: "light",
      chipStyle: "gold",
      tierLabel: "DUAL MODE",
      pattern: "metallic",
      last4: "8291",
      monogram: "NX",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: 0,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0,
      fxUsdPct: 0.5,
      fxNonUsdPct: 2.5,
      atmFeeNote: {
        en: "Free monthly ATM allowance scales with Nexo Loyalty tier",
        zh: "按 Nexo 会员等级提供每月免费 ATM 取现额度",
      },
    },
    rewards: {
      baseCashbackPct: 0.5,
      maxCashbackPct: 2.0,
      monthlyCapUsd: 200,
      rewardToken: "NEXO / BTC",
      note: {
        en: "Credit Mode earns 0.5%–2% cashback (up to $200/mo) depending on NEXO loyalty tier; Debit Mode spends balance directly and earns interest on idle funds.",
        zh: "信用模式按会员等级享 0.5%–2% 返现（月上限 $200）；可一键切换借记模式直接花余额，闲置资金同步赚取利息。",
      },
    },
    eligibility: {
      cnEligibility: "not-supported",
      cnKycNote: {
        en: "Available exclusively to EEA & UK residents.",
        zh: "仅限欧洲经济区（EEA）及英国居民申请。",
      },
      regionsCount: 31,
      regionSummary: {
        en: "European Economic Area (EEA) & UK",
        zh: "仅限欧洲 EEA 与英国",
      },
      usSupported: false,
      euSupported: true,
      apacSupported: false,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "untested",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["BTC", "ETH", "USDT", "USDC", "EURx", "NEXO"],
    summary: {
      en: "Battle-tested dual Credit/Debit Mastercard for European users. Spend without selling your BTC/ETH in Credit Mode, or earn yield in Debit Mode.",
      zh: "欧洲老牌信用/借记双模式万事达卡：信用模式无需卖出 BTC/ETH 即可质押消费，借记模式闲置资金自动生息。",
    },
    pros: {
      en: [
        "Switch between Credit Mode (borrow against crypto) and Debit Mode in one tap",
        "Zero annual fee and zero issuance fee",
        "High $200/mo cashback ceiling for Platinum holders",
      ],
      zh: [
        "一键切换信用模式（抵押加密资产不卖币）与借记模式",
        "0 年费、0 开卡费",
        "白金档月返现上限高达 $200",
      ],
    },
    gotchas: {
      en: [
        "2.5% FX fee on non-base currencies makes it weak for non-EUR travel",
        "Strictly limited to EEA & UK residents",
        "2% top cashback requires holding NEXO tokens for Platinum tier",
      ],
      zh: [
        "非本币消费 2.5% 换汇费偏高，不适合跨币种旅行",
        "仅限欧洲 EEA 与英国居民",
        "拿到最高 2% 返现需持有 NEXO 代币达到白金等级",
      ],
    },
    scenarios: ["high-cashback"],
  },
  {
    slug: "tria-signature",
    pricingUrl: "https://docs.tria.so/card-terms-international",
    name: "Tria Signature",
    issuer: "Tria",
    network: "Visa",
    cardType: "debit",
    custody: "self-custody",
    status: "active",
    verifiedAt: "2026-11-20",
    monthlyVolumeUsd: 18_000_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #3B0764 0%, #86198F 52%, #DB2777 100%)",
      accent: "#F472B6",
      textTone: "light",
      chipStyle: "gold",
      tierLabel: "4.5%–6% BACK",
      pattern: "rings",
      last4: "4500",
      monogram: "TR",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: 0,
      annualFeeUsd: 109,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0,
      fxUsdPct: 0,
      fxNonUsdPct: 1.0,
      atmFeeNote: {
        en: "Included global ATM access; Premium ($250/yr) raises perks & 6% cashback",
        zh: "支持全球 ATM 取现；Premium 档（$250/年）进一步提至 6% 返现",
      },
    },
    rewards: {
      baseCashbackPct: 4.5,
      maxCashbackPct: 6.0,
      monthlyCapUsd: 250,
      rewardToken: "Points / Crypto",
      note: {
        en: "Signature ($109/yr) earns up to 4.5% cashback; Premium ($250/yr) earns up to 6% cashback. Ideal for $3,000+/mo spenders who easily clear the annual fee.",
        zh: "Signature 档（$109/年）享 4.5% 返现，Premium 档（$250/年）享 6% 返现。适合月消费超 $2,000–$3,000 的高频大额用户轻松回本。",
      },
    },
    eligibility: {
      cnEligibility: "passport-only",
      cnKycNote: {
        en: "Available across 97 countries; check passport & residency eligibility in-app.",
        zh: "支持全球 97 个国家/地区，海外居民与合规护照可申请。",
      },
      regionsCount: 97,
      regionSummary: {
        en: "97 countries across Europe, APAC & Americas",
        zh: "覆盖欧洲、亚太与美洲 97 国",
      },
      usSupported: true,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "partial",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["USDC", "USDT", "ETH", "SOL", "BTC"],
    summary: {
      en: "High-yield self-custodial Visa for heavy spenders: 4.5% cashback on Signature ($109/yr) or 6% on Premium ($250/yr) across 97 countries.",
      zh: "面向大额高频消费人群的高返现自托管 Visa 卡：Signature 档（$109/年）即享 4.5% 返现，Premium 档高达 6%。",
    },
    pros: {
      en: [
        "Among the highest headline & net cashback rates (4.5%–6%) in self-custody",
        "1% non-USD FX is competitive compared to 2%+ custodial cards",
        "Available in 97 countries with zero crypto staking lockup required",
      ],
      zh: [
        "自托管赛道极具竞争力的 4.5%–6% 返现比例",
        "非美换汇费仅 1%，优于多数托管 U 卡",
        "无需质押平台币，覆盖 97 个国家/地区",
      ],
    },
    gotchas: {
      en: [
        "$109/yr annual fee ($250/yr Premium) makes it negative EV for light spenders under ~$250/mo",
        "Always check current monthly cashback cap before committing annual fee",
      ],
      zh: [
        "刚性年费 $109（Premium $250），月消费低于 $250 的轻度用户会亏年费",
        "支付年费前务必核对当期月度返现上限条款",
      ],
    },
    scenarios: ["high-cashback", "self-custody", "zero-fx-travel"],
  },
  {
    slug: "coca-card",
    pricingUrl: "https://help.coca.xyz/support/solutions/articles/205000075586-coca-fees-and-limits",
    name: "COCA Visa Card",
    issuer: "COCA",
    network: "Visa",
    cardType: "debit",
    custody: "self-custody",
    status: "active",
    verifiedAt: "2026-12-15",
    monthlyVolumeUsd: 15_000_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #0C4A6E 0%, #0369A1 50%, #38BDF8 100%)",
      accent: "#7DD3FC",
      textTone: "light",
      chipStyle: "silver",
      tierLabel: "MPC WALLET",
      pattern: "waves",
      last4: "8812",
      monogram: "CO",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: 10,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0.5,
      fxUsdPct: 0,
      fxNonUsdPct: 1.0,
      atmFeeNote: {
        en: "Competitive global ATM limits via Visa network",
        zh: "支持 Visa 全球 ATM 取现",
      },
    },
    rewards: {
      baseCashbackPct: 1.0,
      maxCashbackPct: 8.0,
      monthlyCapUsd: 50,
      rewardToken: "COCA",
      note: {
        en: "Non-custodial MPC wallet card pairing up to 8% tiered cashback with monthly claim limits and travel booking perks.",
        zh: "MPC 非托管钱包卡，提供阶梯返现（最高 8%，含月度领取上限）及差旅酒店预订返利。",
      },
    },
    eligibility: {
      cnEligibility: "passport-only",
      cnKycNote: {
        en: "Strong EU/EEA & global coverage; verify local residency eligibility in-app.",
        zh: "主打欧洲与全球多区用户，申请前需确认所在地是否在支持名单内。",
      },
      regionsCount: 60,
      regionSummary: {
        en: "EU/EEA, UK & select global markets",
        zh: "欧洲 EEA、英国及部分全球市场",
      },
      usSupported: false,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "untested",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "partial",
      xPremium: "verified",
    },
    supportedAssets: ["USDT", "USDC", "EURC", "BTC", "ETH"],
    summary: {
      en: "Zero-annual-fee MPC non-custodial Visa card built for security-conscious everyday spenders who want seedless wallet recovery plus cashback.",
      zh: "无助记词 MPC 非托管 Visa 卡，0 年费、安全门槛友好，适合既想要自托管安全又想拿日常返现的用户。",
    },
    pros: {
      en: [
        "MPC wallet eliminates single-point seed phrase risk while staying non-custodial",
        "$0 annual fee and free virtual Visa card",
        "Clean 1% non-USD FX and Apple Pay / Google Pay support",
      ],
      zh: [
        "MPC 钱包架构兼顾非托管安全与免助记词体验",
        "0 年费、虚拟卡免费开通",
        "1% 非美换汇费，支持 Apple Pay 与 Google Pay",
      ],
    },
    gotchas: {
      en: [
        "Cashback comes with monthly claim ceilings and ecosystem token mechanics",
        "Smaller user base and volume than RedotPay or ether.fi",
      ],
      zh: [
        "返现设有月度领取上限且与生态代币机制挂钩",
        "体量小于 RedotPay / ether.fi 等头部产品",
      ],
    },
    scenarios: ["self-custody", "zero-fx-travel"],
  },
  {
    slug: "cryptocom-pro",
    pricingUrl: "https://help.crypto.com/en/articles/5966563-crypto-com-prepaid-visa-card-fees-and-limits-united-states",
    name: "Crypto.com Pro",
    issuer: "Crypto.com",
    network: "Visa",
    cardType: "prepaid",
    custody: "custodial",
    status: "active",
    verifiedAt: "2026-12-14",
    monthlyVolumeUsd: 95_000_000,
    visual: {
      bgStyle: "linear-gradient(135deg, #1E1B4B 0%, #0F172A 50%, #065F46 100%)",
      accent: "#34D399",
      textTone: "light",
      chipStyle: "gold",
      tierLabel: "ROYAL INDIGO",
      pattern: "metallic",
      last4: "3000",
      monogram: "CR",
    },
    fees: {
      virtualIssuanceUsd: 0,
      physicalIssuanceUsd: 0,
      annualFeeUsd: 299.9,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 0,
      fxUsdPct: 0,
      fxNonUsdPct: 0,
      atmFeeNote: {
        en: "Free monthly ATM allowance ($400–$800 depending on tier), then 2%",
        zh: "按等级享每月 $400–$800 免费 ATM 取现额度，超出收 2%",
      },
    },
    rewards: {
      baseCashbackPct: 3.0,
      maxCashbackPct: 5.0,
      monthlyCapUsd: 75,
      rewardToken: "CRO",
      note: {
        en: "Pro (Royal Indigo / Jade Green) costs $299.9/yr (or CRO stake): 3% CRO cashback capped at $75/mo, 0% FX, plus LoungeKey airport lounge access.",
        zh: "Pro 档（皇家靛蓝/翡翠绿）年费 $299.9（或质押 CRO）：享 3% CRO 返现（月封顶 $75）、0% 外币换汇及机场贵宾厅权益。",
      },
    },
    eligibility: {
      cnEligibility: "not-supported",
      cnKycNote: {
        en: "96 countries including US, UK, EU, SG, AU, CA; not available in mainland China.",
        zh: "覆盖美、英、欧、新、澳、加等 96 国，不支持中国大陆居民。",
      },
      regionsCount: 96,
      regionSummary: {
        en: "US, UK, EU, Canada, Australia, Singapore (96 countries)",
        zh: "美国、英国、欧盟、加拿大、澳洲、新加坡等 96 国",
      },
      usSupported: true,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "untested",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["USDC", "USDT", "BTC", "ETH", "CRO", "USD", "EUR"],
    summary: {
      en: "Classic metal Visa travel card with 0% FX across 96 countries, 3% CRO cashback (up to $75/mo), and airport lounge access.",
      zh: "老牌金属旅行 Visa 卡：覆盖 96 国且 0% 外币换汇费，Pro 档享 3% CRO 返现（月上限 $75）与机场贵宾厅。",
    },
    pros: {
      en: [
        "True 0% FX fee across 96 supported countries",
        "Airport lounge access and iconic metal card perks",
        "Long operational track record and global regulatory licensing",
      ],
      zh: [
        "真正 0% 外币换汇费，海外差旅刷外币极省心",
        "附带机场贵宾厅权益与经典金属实体卡",
        "老牌合规大厂，运营周期长、牌照覆盖全",
      ],
    },
    gotchas: {
      en: [
        "$299.9/yr fee (or CRO staking) eats into cashback unless you spend ~$1,000+/mo",
        "Pro cashback is capped at $75/month ($2,500 spend) and paid in CRO",
      ],
      zh: [
        "$299.9 年费（或 CRO 锁仓）门槛较高，月消费不足 $1,000 难以回本",
        "Pro 档月返现上限 $75 且以 CRO 发放",
      ],
    },
    scenarios: ["zero-fx-travel", "high-cashback"],
  },
  {
    slug: "ypt-card",
    name: "YPT Card (Co-branded)",
    issuer: "YPT × RedotPay",
    network: "Visa",
    cardType: "prepaid",
    custody: "custodial",
    status: "active",
    verifiedAt: "2026-12-14",
    monthlyVolumeUsd: null,
    visual: {
      bgStyle: "linear-gradient(135deg, #18181B 0%, #3F1D2E 52%, #E11D48 100%)",
      accent: "#FB7185",
      textTone: "light",
      chipStyle: "silver",
      tierLabel: "AI SUBSCRIPTION",
      pattern: "grid",
      last4: "7500",
      monogram: "YP",
    },
    fees: {
      virtualIssuanceUsd: 7.5,
      physicalIssuanceUsd: null,
      annualFeeUsd: 0,
      monthlyFeeUsd: 0,
      cryptoConversionPct: 1.0,
      fxUsdPct: 0,
      fxNonUsdPct: 1.2,
      atmFeeNote: {
        en: "Virtual card focused on online AI & SaaS subscriptions",
        zh: "主打线上 AI 订阅与海外服务支付的虚拟卡",
      },
    },
    rewards: {
      baseCashbackPct: 0,
      maxCashbackPct: 0,
      monthlyCapUsd: 0,
      rewardToken: "None",
      note: {
        en: "No ongoing cashback—built as a low-entry ($7.5 promo) virtual Visa for ChatGPT, Claude, and X Premium subscriptions.",
        zh: "无常驻消费返现，核心卖点是约 7.5U 低门槛开卡，专攻 ChatGPT、Claude、X 蓝 V 等海外订阅场景。",
      },
    },
    eligibility: {
      cnEligibility: "supported",
      cnKycNote: {
        en: "Streamlined onboarding popular among Chinese-speaking AI & Web3 users.",
        zh: "面向华语 AI 与 Web3 用户优化的开卡流程，申请门槛相对友好（具体以最新 KYC 政策为准）。",
      },
      regionsCount: 80,
      regionSummary: {
        en: "Global / APAC-friendly virtual issuance",
        zh: "面向全球及亚太华语用户的虚拟卡发行",
      },
      usSupported: false,
      euSupported: true,
      apacSupported: true,
    },
    wallets: {
      applePay: true,
      googlePay: true,
      alipayWechat: "verified",
    },
    aiSaasMatrix: {
      chatgpt: "verified",
      claude: "verified",
      cursorGithub: "verified",
      cloudflareVercel: "verified",
      xPremium: "verified",
    },
    supportedAssets: ["USDT", "USDC"],
    summary: {
      en: "Budget-friendly ~$7.5 virtual Visa co-branded with RedotPay, widely tested for ChatGPT Plus, Claude Pro, and X Premium billing.",
      zh: "与 RedotPay 联名推出的低门槛虚拟卡（约 7.5U 开卡），在华语圈实测用于 ChatGPT、Claude、X 蓝 V 订阅口碑较稳。",
    },
    pros: {
      en: [
        "Low ~$7.5 one-time virtual issuance fee with $0 annual fee",
        "High real-world pass rate on OpenAI, Anthropic, and X Premium",
        "Fast USDT top-up and simple onboarding for subscription-only users",
      ],
      zh: [
        "约 7.5U 一次性虚拟卡开卡费，无年费与月费",
        "OpenAI、Claude、X Premium 扣费实测通过率高",
        "USDT 入金门槛低，适合只想解决 AI 订阅的轻度用户",
      ],
    },
    gotchas: {
      en: [
        "No cashback and inherits 1% conversion + 1.2% non-USD FX fees",
        "Custodial prepaid model—keep only what you need for monthly bills",
      ],
      zh: [
        "无返现，且延续 1% 加密兑换 + 1.2% 非美换汇费结构",
        "托管预付模式，建议按月按需充值，不要大额沉淀资金",
      ],
    },
    scenarios: ["ai-subscriptions", "cn-friendly"],
  },
];

export const CRYPTO_CARDS: CryptoCard[] = [
  ...CORE_CRYPTO_CARDS,
  ...EXTRA_CRYPTO_CARDS,
  ...WAVE2_CRYPTO_CARDS,
  ...WAVE3_CRYPTO_CARDS,
  ...WAVE4_CRYPTO_CARDS,
  ...WAVE5_CRYPTO_CARDS,
  ...WAVE6_CRYPTO_CARDS,
  ...WAVE7_CRYPTO_CARDS,
  ...WAVE8_CRYPTO_CARDS,
  ...WAVE9_CRYPTO_CARDS,
  ...WAVE10_CRYPTO_CARDS,
  ...WAVE11_CRYPTO_CARDS,
];

export function getCardBySlug(slug: string): CryptoCard | undefined {
  return CRYPTO_CARDS.find((c) => c.slug === slug);
}

export function getScenarioBySlug(slug: string): ScenarioDefinition | undefined {
  return SCENARIOS.find((s) => s.slug === slug);
}

export { POPULAR_COMPARE_PAIRS } from "../lib/compare-path";
