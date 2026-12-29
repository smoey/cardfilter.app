"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "cardfilter-favorites";
const SYNC_EVENT = "cardfilter-favorites-changed";

function readStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [];
  }
}

function writeStorage(slugs: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: slugs }));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setFavorites(readStorage());
    setHydrated(true);

    const onSync = (e: Event) => {
      const custom = e as CustomEvent<string[]>;
      if (Array.isArray(custom.detail)) {
        setFavorites(custom.detail);
      } else {
        setFavorites(readStorage());
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setFavorites(readStorage());
      }
    };

    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const isFavorite = useCallback(
    (slug: string) => favorites.includes(slug),
    [favorites]
  );

  const toggleFavorite = useCallback((slug: string): boolean => {
    const current = readStorage();
    const exists = current.includes(slug);
    const next = exists
      ? current.filter((s) => s !== slug)
      : [slug, ...current];
    writeStorage(next);
    setFavorites(next);
    return !exists;
  }, []);

  const addManyFavorites = useCallback((slugs: string[]) => {
    const current = readStorage();
    const merged = Array.from(new Set([...slugs, ...current]));
    writeStorage(merged);
    setFavorites(merged);
  }, []);

  const reorderFavorites = useCallback((nextSlugs: string[]) => {
    const dedup = Array.from(new Set(nextSlugs));
    writeStorage(dedup);
    setFavorites(dedup);
  }, []);

  const clearFavorites = useCallback(() => {
    writeStorage([]);
    setFavorites([]);
  }, []);

  return {
    favorites,
    count: favorites.length,
    hydrated,
    isFavorite,
    toggleFavorite,
    addManyFavorites,
    reorderFavorites,
    clearFavorites,
  };
}
