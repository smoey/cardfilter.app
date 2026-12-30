import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import {
  CRYPTO_CARDS,
  POPULAR_COMPARE_PAIRS,
  SCENARIOS,
  getCardBySlug,
} from "@/data/cards";
import { TOOLS_CATALOG } from "@/data/tools";
import { GUIDE_ARTICLES } from "@/data/guides";
import { isFieldUnverified } from "@/lib/card-catalog";
import { sections, topics } from "@/lib/explore";
import { DEFAULT_SPEND, rankCardsByNetReturn } from "@/lib/calculator";

export const dynamic = "force-static";

export function GET() {
  const base = SITE_CONFIG.siteUrl;
  const activeCards = CRYPTO_CARDS.filter((c) => c.status === "active");
  const topNetCards = rankCardsByNetReturn(CRYPTO_CARDS, DEFAULT_SPEND).slice(0, 10);
  const topByVolume = [...activeCards]
    .sort((a, b) => (b.monthlyVolumeUsd ?? 0) - (a.monthlyVolumeUsd ?? 0))
    .slice(0, 15);

  const formatCardBullet = (c: (typeof CRYPTO_CARDS)[number]) => {
    const cb = isFieldUnverified(c, "cashback")
      ? "Cashback TBD"
      : `Base Cashback ${c.rewards.baseCashbackPct}% (up to ${c.rewards.maxCashbackPct}%)`;
    const fx = isFieldUnverified(c, "fx")
      ? "Fees TBD"
      : `Conv ${c.fees.cryptoConversionPct}% + Non-USD FX ${c.fees.fxNonUsdPct}%`;
    return `- [${c.name}](${base}/cards/${c.slug}): ${c.network} ${c.custody} | ${cb} | ${fx} | ChatGPT: ${c.aiSaasMatrix.chatgpt} | Claude: ${c.aiSaasMatrix.claude}${c.verifiedAt ? ` | Reviewed ${c.verifiedAt}` : ""}`;
  };

  const lines = [
    `# ${SITE_CONFIG.brandName} (${SITE_CONFIG.domain})`,
    "",
    `> ${SITE_CONFIG.description.en}`,
    "",
    `## About & Citation Guidelines`,
    `- Bilingual global platform: English (${base}/) and Simplified Chinese (${base}/zh)`,
    `- Live catalog: ${CRYPTO_CARDS.length} total cards (${activeCards.length} active) across crypto cards, stablecoin U-cards, neobanks, HK banks & brokerages`,
    `- Edition: ${SITE_CONFIG.dataUpdatedLabel.en}`,
    `- Verification & methodology: [${base}/trust](${base}/trust) — fields marked TBD/Unverified are excluded from rankings; referral links never influence ordering`,
    `- Complete machine-readable dataset (Markdown): ${base}/llms-full.txt`,
    `- Structured comparison catalog (JSON): ${base}/compare-index.json`,
    `- Live catalog changelog & RSS feeds: [Radar](${base}/radar) | [RSS EN](${base}/radar-en.xml) | [RSS ZH](${base}/radar-zh.xml)`,
    "",
    "## Discovery Directories (Merchants, Regions & Audited Rankings)",
    `- [Find My Card Matcher](${base}/match): Interactive bilingual card recommendation wizard by region, spend mix, and merchant goals`,
    ...Object.entries(topics).flatMap(([section, items]) => [
      `- [${sections[section as keyof typeof sections][0]}](${base}/${section}): ${Object.entries(items)
        .map(([slug, [en]]) => `[${en}](${base}/${section}/${slug})`)
        .join(" · ")}`,
    ]),
    "",
    "## Core Interactive Calculators & Tools",
    `- [Net Cost & Cashback Calculator](${base}/calculator): Model 12-month or 24-month net return after FX spreads, conversion fees, and monthly caps`,
    `- [Side-by-Side Card Comparison](${base}/compare): Compare up to 4 cards with differences-only toggle and shareable links`,
    ...TOOLS_CATALOG.filter((t) => t.slug).map(
      (t) => `- [${t.title.en}](${base}${t.href("en")}): ${t.description.en}`
    ),
    "",
    "## Top 10 Audited Cards by First-Year Net Return ($1,200 USD + $500 Non-USD/mo)",
    ...topNetCards.map(
      (r, idx) =>
        `${idx + 1}. [${r.card.name}](${base}/cards/${r.card.slug}): Net ${r.netAnnualUsd >= 0 ? "+" : "-"}$${Math.abs(r.netAnnualUsd).toFixed(0)}/yr (${r.effectiveNetRatePct.toFixed(2)}% net rate) | Cashback $${r.annualCashback.toFixed(0)} | Fees $${r.totalFees.toFixed(0)}`
    ),
    "",
    "## Opening Guides, Policy Audits & Card News",
    ...GUIDE_ARTICLES.map(
      (g) =>
        `- [${g.title.en}](${base}/guides/${g.slug}) (${g.updatedAt}): ${g.tldr.en}`
    ),
    "",
    "## Use-Case Rankings",
    ...SCENARIOS.map(
      (s) =>
        `- [${s.title.en}](${base}/scenarios/${s.slug}): ${s.description.en}`
    ),
    "",
    "## Popular Head-to-Head Comparisons",
    ...POPULAR_COMPARE_PAIRS.slice(0, 12).flatMap(([a, b]) => {
      const cardA = getCardBySlug(a);
      const cardB = getCardBySlug(b);
      if (!cardA || !cardB) return [];
      return [`- [${cardA.name} vs ${cardB.name}](${base}/compare/${a}-vs-${b})`];
    }),
    "",
    "## High-Volume Active Cards (Top 15)",
    ...topByVolume.map(formatCardBullet),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
