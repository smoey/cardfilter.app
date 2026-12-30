import { SITE_CONFIG } from "@/config/site";
import type { Locale } from "@/types/card";
import { localePath } from "./i18n";
import { radar } from "./radar";

const xml = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export function feed(locale: Locale) {
  const url = (path: string) =>
    xml(SITE_CONFIG.siteUrl + localePath(locale, path));
  const selfUrl = xml(`${SITE_CONFIG.siteUrl}/radar-${locale}.xml`);
  const items = radar(locale);
  const lastBuild = items[0]?.date
    ? new Date(items[0].date).toUTCString()
    : new Date().toUTCString();
  const entries = items.map((e) => {
    const title = xml(e.name + " · " + e.label + " · " + e.from + " → " + e.to);
    return `<item><title>${title}</title><link>${url("/cards/" + e.slug)}</link><guid isPermaLink="false">${e.date}-${e.slug}-${e.field}-${xml(e.to)}</guid><pubDate>${new Date(e.date).toUTCString()}</pubDate></item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>CardFilter · ${locale === "zh" ? "目录动态" : "Catalog updates"}</title><link>${url("/radar")}</link><atom:link href="${selfUrl}" rel="self" type="application/rss+xml"/><language>${locale === "zh" ? "zh-CN" : "en-US"}</language><lastBuildDate>${lastBuild}</lastBuildDate><description>${locale === "zh" ? "CardFilter 全球加密卡与 U 卡目录变更追踪" : "CardFilter global crypto card catalog changelog"}</description>${entries.join("")}</channel></rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600",
      },
    },
  );
}
