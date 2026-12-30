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
  compress: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "motion",
      "@dnd-kit/core",
      "@dnd-kit/sortable",
    ],
  },
  async headers() {
    return [
      {
        source: "/catalog/:file.json.gz",
        headers: [{ key: "Content-Encoding", value: "gzip" }],
      },
      {
        source: "/cards/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      ...[
        "/icon.svg",
        "/apple-icon",
        "/opengraph-image",
        "/manifest.webmanifest",
      ].map((source) => ({
        source,
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
          },
        ],
      })),
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
