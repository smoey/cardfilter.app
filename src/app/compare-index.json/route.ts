import { NextResponse } from "next/server";
import { CRYPTO_CARDS } from "@/data/cards";
import { toCompareCardItem } from "@/lib/card-catalog";

export const dynamic = "force-static";

export function GET() {
  const items = CRYPTO_CARDS.map(toCompareCardItem);
  return NextResponse.json(items, {
    headers: {
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
