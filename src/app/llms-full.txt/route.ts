import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { CRYPTO_CARDS } from "@/data/cards";
import { GUIDE_ARTICLES } from "@/data/guides";

export const dynamic = "force-static";

export function GET() {
  const base = SITE_CONFIG.siteUrl;

  const tableRows = CRYPTO_CARDS.map((c) => {
    const annual = c.fees.annualFeeUsd === 0 ? "Free" : `$${c.fees.annualFeeUsd}`;
    const virt =
      c.fees.virtualIssuanceUsd === 0 ? "Free" : `$${c.fees.virtualIssuanceUsd}`;
    return `| [${c.name}](${base}/cards/${c.slug}) | ${c.network} | ${c.custody} | ${c.rewards.baseCashbackPct}% / ${c.rewards.maxCashbackPct}% | ${c.fees.cryptoConversionPct}% | ${c.fees.fxNonUsdPct}% | ${virt} / ${annual} | ${c.aiSaasMatrix.chatgpt} | ${c.eligibility.cnEligibility} |`;
  });

  const guideBlocks = GUIDE_ARTICLES.flatMap((g) => [
    `### ${g.title.en}`,
    `- URL (EN): ${base}/guides/${g.slug}`,
    `- URL (ZH): ${base}/zh/guides/${g.slug}`,
    `- Updated: ${g.updatedAt}`,
    `- Key Answer (TL;DR): ${g.tldr.en}`,
    ...g.faqs.map((f) => `- Q: ${f.q.en}\n  A: ${f.a.en}`),
    "",
  ]);

  const lines = [
    `# ${SITE_CONFIG.brandName} — Complete Audited Crypto Card Dataset (${SITE_CONFIG.dataUpdatedLabel.en})`,
    "",
    `Canonical domain: ${base}`,
    "",
    `## Complete ${CRYPTO_CARDS.length}-Card Fee, Cashback & AI Billing Table`,
    "",
    "| Card | Network | Custody | Base/Max Cashback | Conv Fee | Non-USD FX | Virtual/Annual | ChatGPT | CN KYC |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ...tableRows,
    "",
    "## Opening Guides, Fee Audits & FAQs",
    "",
    ...guideBlocks,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
