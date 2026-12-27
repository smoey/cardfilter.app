import { BrandMark } from "@/components/BrandMark";
import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";
import { CRYPTO_CARDS } from "@/data/cards";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const cardCount = CRYPTO_CARDS.length;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #070b14 0%, #101936 52%, #092424 100%)",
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
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <BrandMark size={48} />
            <span style={{ fontSize: 32, fontWeight: 800 }}>
              {SITE_CONFIG.brandName}
            </span>
          </div>
          <span
            style={{
              fontSize: 20,
              color: "#6ee7b7",
              border: "1px solid rgba(110, 231, 183, 0.35)",
              borderRadius: 999,
              padding: "8px 20px",
            }}
          >
            {SITE_CONFIG.domain}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            {`Compare ${cardCount}+ Global Cards.`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#cbd5e1",
              lineHeight: 1.35,
            }}
          >
            True FX & Conversion Fees · Net Cashback Calculator · AI Billing
            Matrix · 10 Free Tools
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <span>{`${cardCount} Audited Cards`}</span>
          <span>·</span>
          <span>EN / 中文 Global</span>
          <span>·</span>
          <span>2026 Verified Data</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
