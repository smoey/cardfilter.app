"use client";

import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { getCardArtworkUrl } from "@/data/card-artworks";
import { localePath } from "@/lib/i18n";
import type { CryptoCard, Locale } from "@/types/card";
import { CardVisual, type CardVisualData } from "./CardVisual";
import styles from "./CalculatorCard.module.css";

type CardProps = { card: CardVisualData; locale: Locale };

const MINI_NETWORK_LABEL: Record<CardVisualData["network"], string | null> = {
  Visa: "VISA",
  Mastercard: null,
  Amex: "AMEX",
  UnionPay: "UP",
  Discover: "DISC",
  JCB: "JCB",
};

export const CalculatorCard = memo(function CalculatorCard({
  card,
  locale,
  onPreview,
}: CardProps & { onPreview: (card: CardVisualData) => void }) {
  const { visual, slug, issuerId, issuer, network, name } = card;
  const [failed, setFailed] = useState(false);
  const artwork = getCardArtworkUrl(slug, issuerId, visual.imageUrl);
  const label = locale === "zh" ? `预览卡面 · ${name}` : `Preview ${name}`;

  return (
    <button
      type="button"
      className={styles.mini}
      style={
        { background: visual.bgStyle, "--foil": visual.accent } as CSSProperties
      }
      data-chip={visual.chipStyle}
      data-pattern={visual.pattern}
      data-tone={visual.textTone}
      aria-label={label}
      aria-haspopup="dialog"
      title={label}
      onClick={() => onPreview(card)}
    >
      {artwork && !failed ? (
        <img
          alt=""
          src={artwork}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden="true" className={styles.face}>
          {(visual.monogram || issuer).slice(0, 3).toUpperCase()}
          <span className={styles.network}>{MINI_NETWORK_LABEL[network]}</span>
        </span>
      )}
    </button>
  );
});

export function CardPreview({
  card,
  locale,
  onClose,
}: CardProps & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const zh = locale === "zh";
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={card.name}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      className="m-auto w-[min(92vw,390px)] rounded-3xl bg-white p-0 text-zinc-950 shadow-2xl backdrop:bg-black/60 dark:bg-zinc-900 dark:text-white"
    >
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold leading-tight">{card.name}</h2>
          <button
            type="button"
            aria-label={zh ? "关闭" : "Close"}
            className="shrink-0 rounded-full bg-zinc-500/10 p-2"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        <CardVisual card={card} compact />
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {card.network} ·{" "}
          {zh
            ? "卡面仅供示意，以发行方为准"
            : "Illustrative preview. Actual design may vary."}
        </p>
        <Link
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 p-3 text-sm font-semibold text-white hover:bg-emerald-800"
          href={localePath(locale, `/cards/${card.slug}`)}
        >
          {zh ? "查看卡片详情" : "View card details"} <ArrowUpRight size={16} />
        </Link>
      </div>
    </dialog>
  );
}
