import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep next start available for local development and legacy deployments.
  ...(process.env.CARDFILTER_STANDALONE === "1" && { output: "standalone" as const }),
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
