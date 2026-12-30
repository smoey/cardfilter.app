"use client";

import { useEffect, useState } from "react";
import { preload } from "react-dom";
import { favoriteBucket, type CardWallItem } from "@/lib/card-catalog";
import type { Locale } from "@/types/card";

export type CatalogSeed = {
  url: string;
  initial: CardWallItem[];
  count: number;
};

const requests = new Map<string, Promise<CardWallItem[]>>();

function loadCatalog(url: string) {
  const existing = requests.get(url);
  if (existing) return existing;
  const request = fetch(url)
    .then(async (response) => {
      if (!response.ok) throw new Error(`Catalog HTTP ${response.status}`);
      const cards: CardWallItem[] = await response.json();
      if (!Array.isArray(cards)) throw new Error("Invalid catalog");
      return cards;
    })
    .catch((error) => {
      requests.delete(url);
      throw error;
    });
  requests.set(url, request);
  return request;
}

export function useCatalog(
  url: string,
  selection?: { parts: string[]; slugs: string[] },
) {
  // Start the full download alongside the page JS, except for local favorites.
  if (!selection) preload(url, { as: "fetch", crossOrigin: "anonymous" });
  const [result, setResult] = useState<{
    key: string;
    cards?: CardWallItem[];
  }>();
  const [attempt, setAttempt] = useState(0);
  // Reuse a warm full catalog. For large lists, avoid a burst of small requests.
  let key = url;
  if (selection) {
    const { slugs, parts } = selection;
    const urls = new Set(
      slugs.map((slug) => parts[favoriteBucket(slug, parts.length)]),
    );
    if (!urls.size || (!requests.has(url) && urls.size <= 5))
      key = [...urls].sort().join(" ");
  }
  useEffect(() => {
    if (!key) return;
    let active = true;
    Promise.all(key.split(" ").map(loadCatalog)).then(
      (groups) => {
        if (active)
          setResult({
            key,
            cards: groups.length === 1 ? groups[0] : groups.flat(),
          });
      },
      () => {
        if (active) setResult({ key });
      },
    );
    return () => {
      active = false;
    };
  }, [key, attempt]);
  const current = result?.key === key ? result : undefined;
  return {
    cards: current?.cards,
    loading: !!key && !current,
    failed: !!key && !!current && !current.cards,
    retry: () => {
      setResult(undefined);
      setAttempt((n) => n + 1);
    },
  };
}

export function CatalogStatus({
  locale,
  state,
}: {
  locale: Locale;
  state: ReturnType<typeof useCatalog>;
}) {
  const zh = locale === "zh";
  if (state.loading)
    return (
      <span role="status" className="sr-only">
        {zh ? "正在加载卡片" : "Loading cards"}
      </span>
    );
  if (!state.failed) return null;
  return (
    <div role="alert" className="surface-card rounded-xl p-4 text-sm">
      {zh ? "无法加载完整卡片数据。" : "Could not load the full catalog. "}
      <button type="button" className="underline" onClick={state.retry}>
        {zh ? "重试" : "Retry"}
      </button>
      <button
        type="button"
        className="ml-4 underline"
        onClick={() => location.reload()}
      >
        {zh ? "刷新页面" : "Reload page"}
      </button>
    </div>
  );
}
