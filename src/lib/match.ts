import type { CardWallItem } from "./card-catalog";
import { rankCardsByNetReturn } from "./calculator";

export const regions = ["any", "cn", "us", "eu", "apac"] as const;
export const goals = ["net", "travel", "ai", "self"] as const;
export type Profile = {
  region: (typeof regions)[number];
  goal: (typeof goals)[number];
  passport: boolean;
  physical: boolean;
  apple: boolean;
  usd: number;
  other: number;
};
export const defaultProfile: Profile = {
  region: "any",
  goal: "net",
  passport: false,
  physical: false,
  apple: false,
  usd: 1200,
  other: 500,
};

// Keep personal answers out of requests, server logs and link previews.
export function encodeProfile(p: Profile) {
  return [
    p.region,
    p.goal,
    +p.passport,
    +p.physical,
    +p.apple,
    p.usd,
    p.other,
  ].join(".");
}
export function readProfile(hash: string): Profile | null {
  const match =
    /^#plan=(any|cn|us|eu|apac)\.(net|travel|ai|self)\.([01])\.([01])\.([01])\.(\d{1,5})\.(\d{1,5})$/.exec(
      hash,
    );
  if (!match || +match[6] + +match[7] === 0) return null;
  const [, region, goal, passport, physical, apple, usd, other] = match;
  return {
    region: region as Profile["region"],
    goal: goal as Profile["goal"],
    passport: passport === "1",
    physical: physical === "1",
    apple: apple === "1",
    usd: +usd,
    other: +other,
  };
}

export function matchCards(cards: CardWallItem[], p: Profile) {
  const candidates = cards.filter((c) => {
    if (p.apple && !c.wallets.applePay) return false;
    if (p.goal === "self" && c.custody !== "self-custody") return false;
    if (
      p.goal === "ai" &&
      (c.aiSaasMatrix.chatgpt !== "verified" ||
        c.aiSaasMatrix.claude !== "verified")
    )
      return false;
    if (p.region === "any") return true;
    if (c.unverifiedFields?.includes("kyc")) return false;
    if (p.region === "cn")
      return (
        c.eligibility.cnEligibility === "supported" ||
        (p.passport && c.eligibility.cnEligibility === "passport-only")
      );
    return c.regions[p.region] === true;
  });
  const ranked = rankCardsByNetReturn(candidates, {
    monthlyUsdSpend: p.usd,
    monthlyNonUsdSpend: p.other,
    needPhysical: p.physical,
  });
  if (p.goal === "travel") ranked.sort((a, b) => a.totalFees - b.totalFees);
  return ranked;
}
