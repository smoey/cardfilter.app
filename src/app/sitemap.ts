import { topics } from "@/lib/explore";
import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { CRYPTO_CARDS, POPULAR_COMPARE_PAIRS, SCENARIOS } from "@/data/cards";
import { getMaintenanceTier } from "@/lib/card-catalog";
import { TOOLS_CATALOG } from "@/data/tools";
import { GUIDE_ARTICLES } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl;
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const addLocalized = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    lastModified: Date | null = now
  ) => {
    const clean = path === "/" ? "" : path;
    const enUrl = `${base}${clean || "/"}`;
    const zhUrl = `${base}/zh${clean}`;
    for (const locale of SITE_CONFIG.locales) {
      entries.push({
        url: locale === "zh" ? zhUrl : enUrl,
        lastModified: lastModified ?? undefined,
        changeFrequency,
        priority,
        alternates: {
          languages: {
            en: enUrl,
            zh: zhUrl,
            "x-default": enUrl,
          },
        },
      });
    }
  };

  addLocalized("/", 1.0, "daily");
  addLocalized("/tools", 0.95, "weekly");
  addLocalized("/guides", 0.95, "weekly");
  addLocalized("/calculator", 0.9, "weekly");
  addLocalized("/compare", 0.9, "weekly");

  for (const path of ["/match","/trust","/radar"]) addLocalized(path,0.85,"weekly");
  for (const [section,items] of Object.entries(topics)) {
    addLocalized("/"+section,0.85,"weekly");
    for (const topic of Object.keys(items)) addLocalized("/"+section+"/"+topic,0.8,"weekly");
  }

  for (const tool of TOOLS_CATALOG) {
    if (tool.slug) {
      addLocalized(`/tools/${tool.slug}`, 0.88, "weekly");
    }
  }

  for (const article of GUIDE_ARTICLES) {
    addLocalized(
      `/guides/${article.slug}`,
      0.88,
      "weekly",
      new Date(article.updatedAt)
    );
  }

  for (const card of CRYPTO_CARDS) {
    const priority =
      card.status === "discontinued"
        ? 0.4
        : card.status === "waitlist" || card.status === "watchlist"
          ? 0.6
          : getMaintenanceTier(card) === 1
            ? 0.9
            : 0.8;
    const freq = card.status === "discontinued" ? "monthly" : "weekly";
    addLocalized(`/cards/${card.slug}`, priority, freq, card.verifiedAt ? new Date(card.verifiedAt) : null);
  }

  for (const scenario of SCENARIOS) {
    addLocalized(`/scenarios/${scenario.slug}`, 0.85, "weekly");
  }

  for (const [a, b] of POPULAR_COMPARE_PAIRS) {
    addLocalized(`/compare/${a}-vs-${b}`, 0.8, "weekly");
  }

  return entries;
}
