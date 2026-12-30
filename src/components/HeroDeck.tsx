"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { localePath } from "@/lib/i18n";
import type { CryptoCard, Locale } from "@/types/card";
import styles from "./HeroDeck.module.css";

type Preview = Pick<CryptoCard, "slug" | "name" | "network"> & { artwork: string };

export function HeroDeck({ cards, locale }: { cards: Preview[]; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const zh = locale === "zh";
  const current = cards[index];
  const move = (step: number) => setIndex(i => (i + step + cards.length) % cards.length);

  return (
    <div className={styles.deck} role="group" aria-label={zh ? "卡片预览" : "Card preview"}>
      <div
        className={styles.stage}
        onTouchStart={e => { start.current = e.touches[0].clientX; }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={e => {
          if (start.current === null) return;
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        <div className={styles.orbit} aria-hidden="true" />
        {cards.map((card, i) => {
          const position = (i - index + cards.length) % cards.length;
          const isPrimary = position === 0;
          const face = (
            <Image
              src={card.artwork}
              alt={isPrimary ? `${card.name} — ${card.network} card` : ""}
              width={640}
              height={404}
              sizes="(max-width: 768px) 85vw, 440px"
              priority={isPrimary}
              fetchPriority={isPrimary ? "high" : "low"}
              loading={isPrimary ? undefined : "lazy"}
              draggable={false}
            />
          );
          return (
            <div key={card.slug} className={styles.card} data-position={position}>
              {position === 0 ? (
                <Link href={localePath(locale, `/cards/${card.slug}`)} aria-label={card.name}>{face}</Link>
              ) : (
                <button type="button" tabIndex={-1} aria-label={`${zh ? "预览" : "Preview"} ${card.name}`} onClick={() => setIndex(i)}>{face}</button>
              )}
            </div>
          );
        })}
      </div>
      <div className="relative flex items-center justify-center gap-1">
        <button className={styles.arrow} aria-label={zh ? "上一张" : "Previous card"} onClick={() => move(-1)}><ChevronLeft size={17} /></button>
        <div aria-live="polite" aria-atomic="true" className="w-44 text-center">
          <Link className="inline-flex items-center gap-1 text-sm font-semibold hover:text-emerald-600" href={localePath(locale, `/cards/${current.slug}`)}>
            {current.name} <ArrowUpRight size={14} />
          </Link>
          <div className="text-xs text-zinc-600 dark:text-zinc-400">{current.network} · 0{index + 1} / 0{cards.length}</div>
        </div>
        <button className={styles.arrow} aria-label={zh ? "下一张" : "Next card"} onClick={() => move(1)}><ChevronRight size={17} /></button>
      </div>
    </div>
  );
}
