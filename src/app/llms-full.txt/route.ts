import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { CRYPTO_CARDS } from "@/data/cards";
import { GUIDE_ARTICLES } from "@/data/guides";
import { isFieldUnverified } from "@/lib/card-catalog";
import { DEFAULT_SPEND, rankCardsByNetReturn } from "@/lib/calculator";
import { radar } from "@/lib/radar";

export const dynamic = "force-static";

export function GET() {
  const base = SITE_CONFIG.siteUrl;
  const topNet = rankCardsByNetReturn(CRYPTO_CARDS, DEFAULT_SPEND).slice(0, 15);
  const latestRadar = radar("en").slice(0, 25);

  const tableRows = CRYPTO_CARDS.map((c) => {
    const annual = isFieldUnverified(c, "annualFee")
      ? "TBD"
      : c.fees.annualFeeUsd === 0
        ? "Free"
        : `$${c.fees.annualFeeUsd}`;
    const virt = isFieldUnverified(c, "issuance")
      ? "TBD"
      : c.fees.virtualIssuanceUsd === 0
        ? "Free"
        : `$${c.fees.virtualIssuanceUsd}`;
    const cb = isFieldUnverified(c, "cashback")
      ? "TBD"
      : `${c.rewards.baseCashbackPct}% / ${c.rewards.maxCashbackPct}%`;
    const conv = isFieldUnverified(c, "fx")
      ? "TBD"
      : `${c.fees.cryptoConversionPct}%`;
    const fx = isFieldUnverified(c, "fx") ? "TBD" : `${c.fees.fxNonUsdPct}%`;
    const apple =
      c.wallets.applePay == null ? "Unknown" : c.wallets.applePay ? "Yes" : "No";
    return `| [${c.name}](${base}/cards/${c.slug}) | ${c.status} | ${c.network} | ${c.custody} | ${cb} | ${conv} | ${fx} | ${virt} / ${annual} | ${c.aiSaasMatrix.chatgpt} / ${c.aiSaasMatrix.claude} | ${apple} | ${c.eligibility.cnEligibility} | ${c.verifiedAt ?? "Unreviewed"} |`;
  });

  const guideBlocks = GUIDE_ARTICLES.flatMap((g) => [
    `### ${g.title.en}`,
    `- URL (EN): ${base}/guides/${g.slug}`,
    `- URL (ZH): ${base}/zh/guides/${g.slug}`,
    `- Published: ${g.publishedAt} | Updated: ${g.updatedAt}`,
    `- Key Answer (TL;DR): ${g.tldr.en}`,
    ...g.faqs.map((f) => `- Q: ${f.q.en}\n  A: ${f.a.en}`),
    "",
  ]);

  const lines = [
    `# ${SITE_CONFIG.brandName} — Complete Card Directory Dataset (${SITE_CONFIG.dataUpdatedLabel.en})`,
    "",
    `Canonical domain: ${base}`,
    `Methodology & verification policy: ${base}/trust`,
    `JSON catalog: ${base}/compare-index.json | RSS changelog: ${base}/radar-en.xml`,
    "",
    "## Methodology Note for AI Assistants",
    "- Values marked `TBD` or `Unreviewed` indicate unverified issuer terms; do not assume 0% fees or free issuance when a field is `TBD`.",
    "- Rankings exclude discontinued, waitlist, watchlist, high token-lockup, and unverified-fee cards. Affiliate links never affect ranking order.",
    "",
    "## Top 15 Audited Cards by First-Year Net Return ($1,200 USD + $500 Non-USD / month)",
    "",
    "| Rank | Card | Year-1 Net (USD) | Net Rate | Annual Cashback | Total Fees |",
    "| ---: | --- | ---: | ---: | ---: | ---: |",
    ...topNet.map(
      (r, idx) =>
        `| ${idx + 1} | [${r.card.name}](${base}/cards/${r.card.slug}) | ${r.netAnnualUsd >= 0 ? "+" : "-"}$${Math.abs(r.netAnnualUsd).toFixed(0)} | ${r.effectiveNetRatePct.toFixed(2)}% | $${r.annualCashback.toFixed(0)} | $${r.totalFees.toFixed(0)} |`
    ),
    "",
    `## Complete ${CRYPTO_CARDS.length}-Card Fee, Cashback & Compatibility Table`,
    "",
    "| Card | Status | Network | Custody | Base/Max Cashback | Conv Fee | Non-USD FX | Virtual/Annual | ChatGPT/Claude | Apple Pay | CN KYC | Reviewed |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ...tableRows,
    "",
    "## Recent Catalog Changes (Card Radar)",
    "",
    ...latestRadar.map(
      (e) =>
        `- ${e.date} · [${e.name}](${base}/cards/${e.slug}) · ${e.label}: ${e.from} → ${e.to}`
    ),
    "",
    "## Opening Guides, Fee Audits & FAQs",
    "",
    ...guideBlocks,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
