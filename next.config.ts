import { CRYPTO_CARDS } from "./src/data/cards";
import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  // Keep next start available for local development and legacy deployments.
  ...(process.env.CARDFILTER_STANDALONE === "1" && { output: "standalone" as const }),
  // Validate legacy comparison URLs without bundling card details in middleware.
  env: { CARD_SLUGS: CRYPTO_CARDS.map(({ slug }) => slug).join(",") },
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      { source: "/catalog/:file.json.gz", headers: [{ key: "Content-Encoding", value: "gzip" }] },
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
