"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { track } from "@/lib/events";
import type { Locale } from "@/types/card";
import { useFavorites } from "@/hooks/useFavorites";
import { IconBookmark } from "@/components/icons/CardFilterIcons";
import { toast } from "@/components/liquid-glass/glass-toast";
import { EASE_OUT_EXPO, SPRING_POP } from "@/lib/motion";

interface FavoriteButtonProps {
  slug: string;
  name: string;
  locale: Locale;
  variant?: "icon" | "pill";
}

export function FavoriteButton({
  slug,
  name,
  locale,
  variant = "icon",
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, hydrated } = useFavorites();
  const saved = hydrated && isFavorite(slug);
  const [pulseKey, setPulseKey] = useState(0);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleFavorite(slug);
    if (added) {
      track("card_saved");
      setPulseKey((prev) => prev + 1);
      toast.success(
        locale === "zh" ? `已收藏：${name}` : `Saved ${name} to favorites`
      );
    } else {
      toast.info(
        locale === "zh" ? `已取消收藏：${name}` : `Removed ${name} from favorites`
      );
    }
  };

  const label = saved
    ? locale === "zh"
      ? `取消收藏 ${name}`
      : `Remove ${name} from favorites`
    : locale === "zh"
      ? `收藏 ${name}`
      : `Save ${name}`;

  const renderAnimatedBookmark = (iconClass: string) => (
    <span className="relative inline-flex items-center justify-center">
      <AnimatePresence>
        {pulseKey > 0 && saved && (
          <m.span
            key={pulseKey}
            initial={{ scale: 0.55, opacity: 0.7 }}
            animate={{ scale: 1.85, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.44, ease: EASE_OUT_EXPO }}
            className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-amber-400/75"
          />
        )}
      </AnimatePresence>
      <m.span
        key={pulseKey}
        initial={pulseKey > 0 ? { scale: 0.68, rotate: -14 } : false}
        animate={{ scale: saved ? 1.08 : 1, rotate: 0 }}
        transition={SPRING_POP}
        className="inline-flex items-center justify-center"
      >
        <IconBookmark filled={saved} className={iconClass} />
      </m.span>
    </span>
  );

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={label}
        className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ${
          saved
            ? "border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300"
            : "border-zinc-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        }`}
      >
        {renderAnimatedBookmark("h-4 w-4")}
        <span>
          {saved
            ? locale === "zh"
              ? "已收藏"
              : "Saved"
            : locale === "zh"
              ? "收藏卡片"
              : "Save Card"}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      className={`relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.92] after:absolute after:-inset-1.5 ${
        saved
          ? "border-amber-500/35 bg-amber-500/12 text-amber-600 dark:text-amber-400"
          : "border-zinc-200/80 dark:border-zinc-800 bg-transparent text-zinc-400 dark:text-zinc-500 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-700 dark:hover:text-zinc-200"
      }`}
    >
      {renderAnimatedBookmark("h-3.5 w-3.5")}
    </button>
  );
}
