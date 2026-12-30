import { createHash } from "node:crypto";
import { CRYPTO_CARDS } from "@/data/cards";
import type { Locale, ScenarioSlug } from "@/types/card";
import {
  favoriteBucket,
  toCardWallItems,
  WALL_PAGE_SIZE,
  byVolume,
  type CardWallItem,
} from "./card-catalog";
import {
  DEFAULT_SPEND,
  rankCardsByNetReturn,
  RESULTS_PAGE_SIZE,
} from "./calculator";

function resource(locale: Locale, cards: CardWallItem[]) {
  const body = JSON.stringify(cards);
  const hash = createHash("sha256").update(body).digest("hex").slice(0, 20);
  const file = `${locale}-${hash}.json.gz`;
  return { body, file, url: `/catalog/${file}` };
}

function buildCatalog(locale: Locale) {
  const cards = toCardWallItems(CRYPTO_CARDS, locale);
  const buckets = Array.from({ length: 16 }, () => [] as CardWallItem[]);
  for (const card of cards)
    buckets[favoriteBucket(card.slug, buckets.length)].push(card);
  const full = resource(locale, cards);
  const parts = buckets.map((bucket) => resource(locale, bucket));
  return {
    cards,
    url: full.url,
    parts: parts.map((part) => part.url),
    resources: [full, ...parts],
  };
}

export const catalogs = { en: buildCatalog("en"), zh: buildCatalog("zh") };

export function wallSeed(locale: Locale, scenario?: ScenarioSlug) {
  const { cards, url } = catalogs[locale];
  const matches = cards
    .filter(
      (c) =>
        c.status !== "discontinued" &&
        (!scenario || c.scenarios.includes(scenario)),
    )
    .sort(byVolume);
  return {
    url,
    initial: matches.slice(0, WALL_PAGE_SIZE),
    count: matches.length,
  };
}

export function calculatorSeed(locale: Locale) {
  const { cards, url } = catalogs[locale];
  const ranked = rankCardsByNetReturn(cards, DEFAULT_SPEND);
  const initial = ranked.slice(0, RESULTS_PAGE_SIZE).map((row) => row.card);
  return { url, initial, count: ranked.length };
}
