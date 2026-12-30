import { topics } from "@/lib/explore";
import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import {
  CRYPTO_CARDS,
  POPULAR_COMPARE_PAIRS,
  SCENARIOS,
  getCardBySlug,
} from "@/data/cards";
import { getMaintenanceTier } from "@/lib/card-catalog";
import { TOOLS_CATALOG } from "@/data/tools";
import { GUIDE_ARTICLES } from "@/data/guides";
import radarChanges from "@/data/radar.json";

function maxDate(dates: (string | undefined)[]): Date {
  let latest = 0;
  for (const d of dates) {
    if (!d) continue;
    const ts = Date.parse(d);
    if (Number.isFinite(ts) && ts > latest) latest = ts;
  }
  return latest > 0 ? new Date(latest) : new Date();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl;
  const latestGuideDate = maxDate(GUIDE_ARTICLES.map((g) => g.updatedAt));
  const latestCardDate = maxDate(CRYPTO_CARDS.map((c) => c.verifiedAt));
  const latestRadarDate = maxDate(radarChanges.map((r) => r.date));
  const latestSiteDate = new Date(
    Math.max(
      latestGuideDate.getTime(),
      latestCardDate.getTime(),
      latestRadarDate.getTime()
    )
  );
  const entries: MetadataRoute.Sitemap = [];

  const addLocalized = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    lastModified: Date | null = latestSiteDate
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

  addLocalized("/", 1.0, "daily", latestSiteDate);
  addLocalized("/tools", 0.95, "weekly", latestCardDate);
  addLocalized("/guides", 0.95, "daily", latestGuideDate);
  addLocalized("/calculator", 0.9, "weekly", latestCardDate);
  addLocalized("/compare", 0.9, "weekly", latestCardDate);
  addLocalized("/match", 0.88, "weekly", latestCardDate);
  addLocalized("/radar", 0.88, "daily", latestRadarDate);
  addLocalized("/trust", 0.82, "monthly", latestCardDate);

  for (const [section, items] of Object.entries(topics)) {
    addLocalized("/" + section, 0.85, "weekly", latestCardDate);
    for (const topic of Object.keys(items)) {
      addLocalized("/" + section + "/" + topic, 0.82, "weekly", latestCardDate);
    }
  }

  for (const tool of TOOLS_CATALOG) {
    if (tool.slug) {
      addLocalized(`/tools/${tool.slug}`, 0.88, "weekly", latestCardDate);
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
    addLocalized(
      `/cards/${card.slug}`,
      priority,
      freq,
      card.verifiedAt ? new Date(card.verifiedAt) : null
    );
  }

  for (const scenario of SCENARIOS) {
    addLocalized(`/scenarios/${scenario.slug}`, 0.85, "weekly", latestCardDate);
  }

  for (const [a, b] of POPULAR_COMPARE_PAIRS) {
    const cardA = getCardBySlug(a);
    const cardB = getCardBySlug(b);
    const pairMod =
      cardA?.verifiedAt || cardB?.verifiedAt
        ? maxDate([cardA?.verifiedAt, cardB?.verifiedAt])
        : latestCardDate;
    addLocalized(`/compare/${a}-vs-${b}`, 0.82, "weekly", pairMod);
  }

  return entries;
}
