import { NextRequest, NextResponse } from "next/server";

/**
 * English is the default locale and lives at the root (no /en prefix).
 * Chinese stays under /zh. Every unprefixed path is rewritten internally
 * to the [locale]="en" route, while legacy /en/* URLs redirect permanently
 * to their unprefixed equivalent.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (req.headers.get("x-en-rewrite")) return NextResponse.next();

  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || req.nextUrl.host;
  const proto = "https";
  const origin = `${proto}://${host}`;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const target = pathname === "/en" ? "/" : pathname.slice(3) || "/";
    return NextResponse.redirect(new URL(
      `${target}${req.nextUrl.search}`,
      origin
    ), 301);
  }

  if (pathname === "/zh" || pathname.startsWith("/zh/")) {
    return NextResponse.next();
  }

  const dest = new URL(req.url);
  dest.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  const headers = new Headers(req.headers);
  headers.set("x-en-rewrite", "1");
  return NextResponse.rewrite(dest, { request: { headers } });
}

export const config = {
  matcher: [
    "/((?!_next/|api/|sitemap\\.xml|robots\\.txt|llms\\.txt|llms-full\\.txt|manifest\\.webmanifest|opengraph-image|icon\\.svg|apple-icon|favicon\\.ico|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
