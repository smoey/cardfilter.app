import { SITE_CONFIG } from "@/config/site";
import type { Locale } from "@/types/card";
import { localePath } from "./i18n";
import { radar } from "./radar";

const xml = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export function feed(locale: Locale) {
  const url = (path: string) =>
    xml(SITE_CONFIG.siteUrl + localePath(locale, path));
  const entries = radar(locale).map((e) => {
    const title = xml(e.name + " · " + e.label + " · " + e.from + " → " + e.to);
    return `<item><title>${title}</title><link>${url("/cards/" + e.slug)}</link><guid isPermaLink="false">${e.date}-${e.slug}-${e.field}-${xml(e.to)}</guid><pubDate>${new Date(e.date).toUTCString()}</pubDate></item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>CardFilter · ${locale === "zh" ? "目录动态" : "Catalog updates"}</title><link>${url("/radar")}</link><description>CardFilter catalog edits</description>${entries.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
