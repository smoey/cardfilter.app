import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { getCardBySlug, CRYPTO_CARDS } from "@/data/cards";
import { getGuideBySlug } from "@/data/guides";
import { getScenarioBySlug } from "@/data/scenarios";
import { TOOLS_CATALOG } from "@/data/tools";
import { isFieldUnverified } from "@/lib/card-catalog";
import { sections, topics, type Section } from "@/lib/explore";
import { BrandMark } from "@/components/BrandMark";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const type = searchParams.get("type") ?? "default";
  const slug = searchParams.get("slug") ?? "";
  const sectionParam = searchParams.get("section") ?? "";

  let eyebrow = SITE_CONFIG.domain;
  let heading = `Compare ${CRYPTO_CARDS.length}+ Global Cards`;
  let subline =
    "True FX & Conversion Fees · Net Cashback Calculator · AI Billing Matrix";
  let pills: string[] = [
    `${CRYPTO_CARDS.length} Cards`,
    "EN / ZH Global",
    "CardFilter",
  ];

  if (type === "card" && slug) {
    const card = getCardBySlug(slug);
    if (card) {
      const fxUnv = isFieldUnverified(card, "fx");
      const cbUnv = isFieldUnverified(card, "cashback");
      const annUnv = isFieldUnverified(card, "annualFee");
      const fx = (
        card.fees.cryptoConversionPct + card.fees.fxNonUsdPct
      ).toFixed(1);
      const annual =
        card.fees.annualFeeUsd === 0 ? "$0/yr" : `$${card.fees.annualFeeUsd}/yr`;
      eyebrow = `${card.issuer} · ${card.network} · ${card.cardType.toUpperCase()}`;
      heading = card.name;
      subline = card.summary.en.slice(0, 140);
      pills = [
        cbUnv
          ? "Cashback TBD"
          : `Cashback ${card.rewards.baseCashbackPct}%–${card.rewards.maxCashbackPct}%`,
        fxUnv ? "Conv+FX TBD" : `Conv+FX ${fx}%`,
        annUnv ? "Annual TBD" : `Annual ${annual}`,
        card.verifiedAt ? `Reviewed ${card.verifiedAt}` : "Review pending",
      ];
    }
  } else if (type === "guide" && slug) {
    const guide = getGuideBySlug(slug);
    if (guide) {
      eyebrow = `Guide · ${guide.readMinutes} min read · Updated ${guide.updatedAt}`;
      heading = guide.title.en.slice(0, 90);
      subline = guide.tldr.en.slice(0, 150);
      pills = [
        "CardFilter Research Desk",
        `${guide.relatedCards.length} Cards Referenced`,
      ];
    }
  } else if (type === "compare" && slug) {
    const [aSlug, bSlug] = slug.split("-vs-");
    const cardA = aSlug ? getCardBySlug(aSlug) : undefined;
    const cardB = bSlug ? getCardBySlug(bSlug) : undefined;
    if (cardA && cardB) {
      const feeA = isFieldUnverified(cardA, "fx")
        ? "TBD"
        : `${(cardA.fees.cryptoConversionPct + cardA.fees.fxNonUsdPct).toFixed(1)}%`;
      const feeB = isFieldUnverified(cardB, "fx")
        ? "TBD"
        : `${(cardB.fees.cryptoConversionPct + cardB.fees.fxNonUsdPct).toFixed(1)}%`;
      const cbA = isFieldUnverified(cardA, "cashback")
        ? "TBD"
        : `${cardA.rewards.baseCashbackPct}%`;
      const cbB = isFieldUnverified(cardB, "cashback")
        ? "TBD"
        : `${cardB.rewards.baseCashbackPct}%`;
      eyebrow = "Head-to-Head Comparison · 2026 Audit";
      heading = `${cardA.name} vs ${cardB.name}`;
      subline = `Side-by-side fees, cashback caps, custody model & AI subscription compatibility.`;
      pills = [
        `${cardA.name}: ${cbA} / ${feeA} FX`,
        `${cardB.name}: ${cbB} / ${feeB} FX`,
      ];
    }
  } else if (type === "scenario" && slug) {
    const scenario = getScenarioBySlug(slug);
    if (scenario) {
      const count = CRYPTO_CARDS.filter(
        (c) => c.status === "active" && c.scenarios.includes(scenario.slug)
      ).length;
      eyebrow = `Use-Case Ranking · ${count} Active Cards`;
      heading = scenario.title.en.slice(0, 86);
      subline = scenario.description.en.slice(0, 145);
      pills = [scenario.shortLabel.en, `${count} Active Picks`, "CardFilter"];
    }
  } else if (type === "explore" && sectionParam in sections) {
    const section = sectionParam as Section;
    const topicLabel =
      slug && Object.hasOwn(topics[section], slug)
        ? topics[section][slug][0]
        : null;
    eyebrow = `${sections[section][0]} · ${SITE_CONFIG.domain}`;
    heading = topicLabel
      ? `${topicLabel} — ${sections[section][0]}`
      : sections[section][0];
    subline =
      section === "merchants"
        ? "Recorded merchant billing compatibility across active crypto & global cards."
        : section === "countries"
          ? "Regional availability & KYC eligibility across 630+ tracked global cards."
          : "Transparent first-year net reward & lowest total fee rankings ($1,700/mo benchmark).";
    pills = [
      `${CRYPTO_CARDS.filter((c) => c.status === "active").length} Active Cards`,
      "Audited Catalog",
      "CardFilter",
    ];
  } else if (type === "tool" && slug) {
    const tool = TOOLS_CATALOG.find((t) => t.slug === slug);
    if (tool) {
      eyebrow = "Free Interactive Finance Tool";
      heading = tool.title.en;
      subline = tool.description.en.slice(0, 150);
      pills = ["Instant Calculation", "No Login Required", "CardFilter"];
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background:
            "linear-gradient(135deg, #070b14 0%, #0f172a 55%, #062822 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <BrandMark size={44} />
            <span style={{ fontSize: 30, fontWeight: 800 }}>
              {SITE_CONFIG.brandName}
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              color: "#6ee7b7",
              border: "1px solid rgba(110, 231, 183, 0.35)",
              borderRadius: 999,
              padding: "6px 18px",
            }}
          >
            {eyebrow}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: heading.length > 42 ? 44 : 56,
              fontWeight: 800,
              lineHeight: 1.14,
              letterSpacing: "-0.02em",
            }}
          >
            {heading}
          </div>
          <div style={{ fontSize: 24, color: "#cbd5e1", lineHeight: 1.4 }}>
            {subline}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {pills.map((pill) => (
            <span
              key={pill}
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "#ecfdf5",
                background: "rgba(16, 185, 129, 0.16)",
                border: "1px solid rgba(52, 211, 153, 0.3)",
                borderRadius: 12,
                padding: "8px 16px",
              }}
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control":
          "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
      },
    }
  );
}
