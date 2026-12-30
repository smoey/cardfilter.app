import type { CardWallItem } from "./card-catalog";
import type { MerchantSupport } from "@/types/card";
import { DEFAULT_SPEND, rankCardsByNetReturn } from "./calculator";

export const sections = {
  merchants: ["Merchant checker", "商户兼容性"],
  countries: ["Regional coverage", "地区选卡"],
  rankings: ["Card rankings", "卡片排行榜"],
} as const;
export type Section = keyof typeof sections;
export const topics: Record<
  Section,
  Record<string, readonly [string, string]>
> = {
  merchants: {
    chatgpt: ["ChatGPT", "ChatGPT"],
    claude: ["Claude", "Claude"],
    "cursor-github": ["Cursor / GitHub", "Cursor / GitHub"],
    "cloudflare-vercel": ["Cloudflare / Vercel", "Cloudflare / Vercel"],
    "x-premium": ["X Premium", "X Premium"],
    "alipay-wechat": ["Alipay / WeChat Pay", "支付宝 / 微信支付"],
    "apple-pay": ["Apple Pay", "Apple Pay"],
    "google-pay": ["Google Pay", "Google Pay"],
  },
  countries: {
    "united-states": ["United States", "美国"],
    "european-union": ["European Union", "欧盟"],
    "asia-pacific": ["Asia Pacific", "亚太地区"],
    "mainland-china": ["Mainland China", "中国大陆"],
  },
  rankings: {
    "net-rewards": ["Year-one net rewards", "首年净收益"],
    "lowest-fees": ["Lowest total fees", "最低总费用"],
    "no-annual-fee": ["No recurring fee", "免年费月费"],
    "self-custody": ["Self-custody", "自托管"],
    "ai-subscriptions": ["ChatGPT & Claude", "AI 订阅"],
  },
};

function merchant(card: CardWallItem, topic: string): MerchantSupport {
  const m = card.aiSaasMatrix;
  const wallet = (supported: boolean | null) =>
    supported == null ? "untested" : supported ? "verified" : "blocked";
  switch (topic) {
    case "chatgpt":
      return m.chatgpt;
    case "claude":
      return m.claude;
    case "cursor-github":
      return m.cursorGithub;
    case "cloudflare-vercel":
      return m.cloudflareVercel;
    case "x-premium":
      return m.xPremium;
    case "alipay-wechat":
      return card.wallets.alipayWechat;
    case "apple-pay":
      return wallet(card.wallets.applePay);
    case "google-pay":
      return wallet(card.wallets.googlePay);
    default:
      return "untested";
  }
}

export type Listing = {
  slug: string;
  name: string;
  network: string;
  status: MerchantSupport;
  value?: number;
  date?: string;
  stake?: number;
  fee?: number;
  reward?: number;
};

export function listings(
  cards: CardWallItem[],
  section: Section,
  topic: string,
): Listing[] {
  const base = (c: CardWallItem) => ({
    slug: c.slug,
    name: c.name,
    network: c.network,
    date: c.verifiedAt,
    stake: c.minStakeUsd,
  });
  if (section === "rankings") {
    const ranked = rankCardsByNetReturn(
      cards.filter((c) => {
        if (topic === "no-annual-fee")
          return !c.fees.annualFeeUsd && !c.fees.monthlyFeeUsd;
        if (topic === "self-custody") return c.custody === "self-custody";
        if (topic === "ai-subscriptions")
          return (
            c.aiSaasMatrix.chatgpt === "verified" &&
            c.aiSaasMatrix.claude === "verified"
          );
        return true;
      }),
      DEFAULT_SPEND,
    );
    const cost = topic === "lowest-fees";
    if (cost) ranked.sort((a, b) => a.totalFees - b.totalFees);
    return ranked.map((r) => ({
      ...base(r.card),
      status: "verified",
      value: cost ? r.totalFees : r.netAnnualUsd,
      fee: r.totalFees,
      reward: r.annualCashback,
    }));
  }
  const order = { verified: 0, partial: 1, blocked: 2, untested: 3 };
  return cards
    .filter((c) => c.status === "active")
    .map((c) => {
      let status: MerchantSupport;
      if (section === "merchants") status = merchant(c, topic);
      else if (c.unverifiedFields?.includes("kyc")) status = "untested";
      else if (topic === "mainland-china") {
        const cn = c.eligibility.cnEligibility;
        status =
          cn === "supported"
            ? "verified"
            : cn === "unknown"
              ? "untested"
              : cn === "not-supported"
                ? "blocked"
                : "partial";
      } else {
        const region =
          c.regions[
            topic === "united-states"
              ? "us"
              : topic === "european-union"
                ? "eu"
                : "apac"
          ];
        status = region == null ? "untested" : region ? "verified" : "blocked";
      }
      return { ...base(c), status };
    })
    .sort(
      (a, b) =>
        order[a.status] - order[b.status] || a.name.localeCompare(b.name, "en"),
    );
}
