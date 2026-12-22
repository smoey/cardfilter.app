import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { CRYPTO_CARDS, POPULAR_COMPARE_PAIRS, SCENARIOS } from "@/data/cards";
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
    lastModified: Date = now
  ) => {
    const clean = path === "/" ? "" : path;
    for (const locale of SITE_CONFIG.locales) {
      entries.push({
        url: locale === "zh" ? `${base}/zh${clean}` : `${base}${clean || "/"}`,
        lastModified,
        changeFrequency,
        priority,
        alternates: {
          languages: {
            en: `${base}${clean || "/"}`,
            zh: `${base}/zh${clean}`,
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
    addLocalized(
      `/cards/${card.slug}`,
      0.85,
      "weekly",
      new Date(card.verifiedAt)
    );
  }

  for (const scenario of SCENARIOS) {
    addLocalized(`/scenarios/${scenario.slug}`, 0.85, "weekly");
  }

  for (const [a, b] of POPULAR_COMPARE_PAIRS) {
    addLocalized(`/compare/${a}-vs-${b}`, 0.8, "weekly");
  }

  return entries;
}
