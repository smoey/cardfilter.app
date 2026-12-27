import { comparePath } from "@/lib/compare-path";
import { NextRequest, NextResponse } from "next/server";

const cardSlugs = new Set(process.env.CARD_SLUGS?.split(","));
// Per-process unguessable token so internal /en rewrites pass once while
// preventing external clients from forging x-en-rewrite to bypass middleware.
const INTERNAL_REWRITE_TOKEN = crypto.randomUUID();

function resolveOrigin(req: NextRequest): string {
  const host =
    req.headers.get("x-forwarded-host") ||
    req.headers.get("host") ||
    req.nextUrl.host;
  const forwardedProto = req.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const proto =
    forwardedProto === "http" || forwardedProto === "https"
      ? forwardedProto
      : req.nextUrl.protocol.replace(/:$/, "") || "https";
  return `${proto}://${host}`;
}

/**
 * English is the default locale and lives at the root (no /en prefix).
 * Chinese stays under /zh. Every unprefixed path is rewritten internally
 * to the [locale]="en" route, while legacy /en/* URLs redirect permanently
 * to their unprefixed equivalent.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (req.headers.get("x-en-rewrite") === INTERNAL_REWRITE_TOKEN) {
    return NextResponse.next();
  }

  const origin = resolveOrigin(req);
  const requestHeaders = new Headers(req.headers);
  requestHeaders.delete("x-en-rewrite");

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const target = pathname === "/en" ? "/" : pathname.slice(3) || "/";
    return NextResponse.redirect(
      new URL(`${target}${req.nextUrl.search}`, origin),
      301
    );
  }

  // Keep old links working before the static pair route rejects unknown paths.
  const match = pathname.match(/^\/(zh\/)?compare\/([^/]+)$/);
  if (match) {
    const slugs = match[2].split("-vs-");
    if (
      slugs.length !== 2 ||
      slugs[0] === slugs[1] ||
      !slugs.every((s) => cardSlugs.has(s))
    ) {
      // Avoid Next 15 logging a NoFallbackError for every bogus crawler URL.
      return new NextResponse("Not Found", { status: 404 });
    }
    const path = comparePath(slugs);
    if (path.startsWith("/compare?")) {
      const target = new URL(
        (match[1] ? "/zh" : "") + path,
        process.env.NEXT_PUBLIC_SITE_URL || origin
      );
      return NextResponse.redirect(target, 307);
    }
  }

  if (pathname === "/zh" || pathname.startsWith("/zh/")) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const dest = new URL(req.url);
  dest.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  requestHeaders.set("x-en-rewrite", INTERNAL_REWRITE_TOKEN);
  return NextResponse.rewrite(dest, { request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/((?!_next/|api/|sitemap\\.xml|robots\\.txt|llms\\.txt|llms-full\\.txt|compare-index\\.json|manifest\\.webmanifest|opengraph-image|icon\\.svg|apple-icon|favicon\\.ico|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
