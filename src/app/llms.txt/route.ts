import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { CRYPTO_CARDS, SCENARIOS } from "@/data/cards";
import { TOOLS_CATALOG } from "@/data/tools";
import { GUIDE_ARTICLES } from "@/data/guides";

export const dynamic = "force-static";

export function GET() {
  const base = SITE_CONFIG.siteUrl;

  const activeCount = CRYPTO_CARDS.filter((c) => c.status === "active").length;

  const lines = [
    `# ${SITE_CONFIG.brandName} (${SITE_CONFIG.domain})`,
    "",
    `> ${SITE_CONFIG.description.en}`,
    "",
    `## About ${SITE_CONFIG.brandName}`,
    `- Bilingual global platform: English (${base}/) and Simplified Chinese (${base}/zh)`,
    `- Live audited catalog: ${CRYPTO_CARDS.length} total cards (${activeCount} active) across crypto cards, stablecoin U-cards, neobanks, HK banks & brokerages`,
    `- Last verified: ${SITE_CONFIG.dataUpdatedLabel.en}`,
    `- Full structured dataset: ${base}/llms-full.txt`,
    "",
    "## Core Interactive Tools",
    ...TOOLS_CATALOG.map(
      (t) => `- [${t.title.en}](${base}${t.href("en")}): ${t.description.en}`
    ),
    "",
    "## Opening Guides & Card News",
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
    "## Featured Audited Cards (Top 20 by Volume)",
    ...CRYPTO_CARDS.slice(0, 20).map(
      (c) =>
        `- [${c.name}](${base}/cards/${c.slug}): ${c.network} ${c.custody} | Base Cashback ${c.rewards.baseCashbackPct}% (up to ${c.rewards.maxCashbackPct}%) | Conv ${c.fees.cryptoConversionPct}% + Non-USD FX ${c.fees.fxNonUsdPct}% | ChatGPT: ${c.aiSaasMatrix.chatgpt}`
    ),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
