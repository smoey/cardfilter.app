import type { ScenarioDefinition } from "@/types/card";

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

export function getScenarioBySlug(
  slug: string
): ScenarioDefinition | undefined {
  return SCENARIOS.find((s) => s.slug === slug);
}
