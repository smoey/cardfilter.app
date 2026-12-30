"use client";

import { useId, useState } from "react";
import type { CardNetwork, CryptoCard } from "@/types/card";
import { getCardArtworkUrl } from "@/data/card-artworks";

export type CardVisualData = Pick<
  CryptoCard,
  "slug" | "issuerId" | "visual" | "network" | "name" | "issuer" | "cardType" | "custody"
>;

interface CardVisualProps {
  card: CardVisualData;
  compact?: boolean;
  priority?: boolean;
}

const NETWORK_BIN_PREFIX: Record<CardNetwork, string> = {
  Visa: "4829",
  Mastercard: "5392",
  Amex: "3759",
  UnionPay: "6221",
  Discover: "6011",
  JCB: "3528",
};

function CardPatternOverlay({
  pattern = "rings",
  accent,
}: {
  pattern?: CryptoCard["visual"]["pattern"];
  accent: string;
}) {
  const uid = useId();

  if (pattern === "grid") {
    const patternId = `card-grid-${uid}`;
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="white"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  if (pattern === "waves") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
        viewBox="0 0 400 250"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 190 Q 100 130 200 175 T 400 155 L 400 250 L 0 250 Z"
          fill="white"
          fillOpacity="0.25"
        />
        <path
          d="M0 215 Q 130 165 250 205 T 400 185 L 400 250 L 0 250 Z"
          fill={accent}
          fillOpacity="0.35"
        />
      </svg>
    );
  }

  if (pattern === "metallic") {
    return (
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(125deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 1px, transparent 1px, transparent 5px)",
        }}
      />
    );
  }

  // Default: rings / mesh
  return (
    <svg
      className="pointer-events-none absolute -right-10 -bottom-12 h-56 w-56 opacity-[0.14]"
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="66" stroke="white" strokeWidth="1" />
      <circle cx="100" cy="100" r="42" stroke={accent} strokeWidth="1.4" />
    </svg>
  );
}

function EmvChip({
  styleType,
  compact,
}: {
  styleType: "gold" | "silver";
  compact: boolean;
}) {
  const bg =
    styleType === "gold"
      ? "linear-gradient(135deg, #FDE68A 0%, #F59E0B 48%, #B45309 100%)"
      : "linear-gradient(135deg, #F8FAFC 0%, #CBD5E1 48%, #64748B 100%)";

  return (
    <div
      className={`relative rounded-[6px] border border-black/25 shadow-inner overflow-hidden ${
        compact ? "w-8 h-6" : "w-10 h-7"
      }`}
      style={{ background: bg }}
    >
      {/* Authentic EMV contact circuit lines */}
      <svg
        className="h-full w-full opacity-55"
        viewBox="0 0 40 28"
        fill="none"
        stroke="#1E293B"
        strokeWidth="1"
      >
        <line x1="0" y1="9" x2="14" y2="9" />
        <line x1="0" y1="19" x2="14" y2="19" />
        <line x1="26" y1="9" x2="40" y2="9" />
        <line x1="26" y1="19" x2="40" y2="19" />
        <rect x="14" y="4" width="12" height="20" rx="2" />
        <line x1="20" y1="0" x2="20" y2="4" />
        <line x1="20" y1="24" x2="20" y2="28" />
      </svg>
    </div>
  );
}

function NetworkMark({
  network,
  isLightText,
  compact,
}: {
  network: CardNetwork;
  isLightText: boolean;
  compact: boolean;
}) {
  if (network === "Visa") {
    return (
      <span
        className={`font-black italic tracking-tighter leading-none ${
          isLightText ? "text-white/95" : "text-slate-900"
        } ${compact ? "text-sm" : "text-xl"}`}
      >
        VISA
      </span>
    );
  }

  if (network === "Mastercard") {
    return (
      <div className="flex flex-col items-end">
        <div className="flex items-center">
          <span
            className={`rounded-full bg-[#EB001B]/95 ${
              compact ? "w-4 h-4" : "w-5 h-5"
            }`}
          />
          <span
            className={`rounded-full bg-[#F79E1B]/95 -ml-2 mix-blend-screen ${
              compact ? "w-4 h-4" : "w-5 h-5"
            }`}
          />
        </div>
        {!compact && (
          <span
            className={`mt-0.5 text-[8px] font-semibold tracking-wide lowercase ${
              isLightText ? "text-white/75" : "text-slate-700"
            }`}
          >
            mastercard
          </span>
        )}
      </div>
    );
  }

  if (network === "Amex") {
    return (
      <span
        className={`inline-flex items-center rounded border px-1.5 py-0.5 font-black tracking-tight leading-none ${
          isLightText
            ? "border-white/40 bg-white/15 text-white"
            : "border-slate-900/30 bg-slate-900/10 text-slate-900"
        } ${compact ? "text-[10px]" : "text-xs"}`}
      >
        AMEX
      </span>
    );
  }

  if (network === "UnionPay") {
    return (
      <span
        className={`inline-flex items-center overflow-hidden rounded font-bold tracking-tight leading-none text-white ${
          compact ? "text-[9px]" : "text-[10px]"
        }`}
      >
        <span className="bg-[#D40026] px-1 py-0.5">Union</span>
        <span className="bg-[#00447C] px-1 py-0.5">Pay</span>
      </span>
    );
  }

  if (network === "JCB") {
    return (
      <span
        className={`inline-flex items-center overflow-hidden rounded font-black tracking-tight leading-none text-white ${
          compact ? "text-[9px]" : "text-[11px]"
        }`}
      >
        <span className="bg-[#0B4EA2] px-1 py-0.5">J</span>
        <span className="bg-[#D71920] px-1 py-0.5">C</span>
        <span className="bg-[#008C45] px-1 py-0.5">B</span>
      </span>
    );
  }

  return (
    <span
      className={`font-extrabold tracking-tight uppercase leading-none ${
        isLightText ? "text-white/95" : "text-slate-900"
      } ${compact ? "text-[10px]" : "text-xs"}`}
    >
      DISCOVER
    </span>
  );
}

export function CardVisual({
  card,
  compact = false,
  priority = false,
}: CardVisualProps) {
  const { visual, network, name, issuer, cardType, slug, issuerId } = card;
  const [imgFailed, setImgFailed] = useState(false);

  const artworkUrl = getCardArtworkUrl(slug, issuerId, visual.imageUrl);

  // Official real card artwork (with automatic fallback to synthetic card if missing or failed)
  if (artworkUrl && !imgFailed) {
    return (
      <div
        className={`group/cardart relative w-full aspect-[1.586/1] overflow-hidden shadow-md artwork-outline select-none bg-zinc-900 ${
          compact ? "rounded-xl" : "rounded-[14px]"
        }`}
      >
        <img
          src={artworkUrl}
          alt={`${name} — ${issuer} ${network} card`}
          width={640}
          height={404}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 340px"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover/cardart:scale-[1.015]"
        />
        {/* Subtle physical card bevel & specular sheen */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15 dark:ring-white/12"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.0) 38%, rgba(0,0,0,0.08) 100%)",
          }}
        />
      </div>
    );
  }

  const isLightText = visual.textTone !== "dark";
  const last4 = visual.last4 || "4829";
  const binPrefix = NETWORK_BIN_PREFIX[network] ?? "4829";
  const monogram = visual.monogram || issuer.slice(0, 2).toUpperCase();

  return (
    <div
      className={`relative w-full aspect-[1.586/1] overflow-hidden shadow-md artwork-outline select-none flex flex-col justify-between ${
        compact ? "rounded-xl p-3.5" : "rounded-[14px] p-4 sm:p-5"
      } ${isLightText ? "text-white" : "text-slate-900"}`}
      style={{ background: visual.bgStyle }}
    >
      {/* Ambient radial glow + specular top sheen */}
      <div
        className="pointer-events-none absolute -top-14 -right-12 h-40 w-40 rounded-full opacity-35 blur-2xl"
        style={{ backgroundColor: visual.accent }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 15% 5%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 45%, rgba(0,0,0,0.18) 100%)",
        }}
      />

      <CardPatternOverlay pattern={visual.pattern} accent={visual.accent} />

      {/* Top row: Brand Monogram + Name + Tier Badge */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`flex shrink-0 items-center justify-center rounded-lg font-bold tracking-tight border ${
              isLightText
                ? "bg-white/15 border-white/20 text-white"
                : "bg-slate-900/10 border-slate-900/15 text-slate-900"
            } ${compact ? "h-6 w-6 text-[10px]" : "h-7 w-7 text-[11px]"}`}
          >
            {monogram}
          </span>
          <div className="min-w-0">
            <p
              className={`font-bold tracking-tight leading-tight truncate ${
                compact ? "text-xs" : "text-sm"
              }`}
            >
              {name}
            </p>
            <p
              className={`text-[10px] uppercase tracking-wider truncate mt-0.5 ${
                isLightText ? "text-white/70" : "text-slate-600"
              }`}
            >
              {issuer}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 inline-flex items-center rounded-full backdrop-blur-sm px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase border ${
            isLightText
              ? "bg-white/15 text-white/95 border-white/20"
              : "bg-slate-900/10 text-slate-900 border-slate-900/15"
          }`}
        >
          {visual.tierLabel}
        </span>
      </div>

      {/* Middle row: EMV Chip + Contactless + Card Type */}
      <div className="relative z-10 flex items-center justify-between my-auto">
        <div className="flex items-center gap-2.5">
          <EmvChip styleType={visual.chipStyle} compact={compact} />
          <svg
            className={`${compact ? "w-3.5 h-3.5" : "w-4 h-4"} ${
              isLightText ? "text-white/65" : "text-slate-600"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M8.5 16.5a5 5 0 0 1 0-9" />
            <path d="M12 19a8.5 8.5 0 0 1 0-14" />
            <path d="M15.5 21.5a12 12 0 0 1 0-19" />
          </svg>
        </div>

        {!compact && (
          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${
              isLightText ? "text-white/55" : "text-slate-500"
            }`}
          >
            {cardType}
          </span>
        )}
      </div>

      {/* Bottom row: Full Masked Card Number + Valid Thru + Network Mark */}
      <div className="relative z-10 flex items-end justify-between gap-2">
        <div className="space-y-1">
          <p
            className={`font-mono tracking-[0.16em] ${
              isLightText ? "text-white/90" : "text-slate-900"
            } ${compact ? "text-[10px]" : "text-[13px]"}`}
          >
            {compact ? `•••• ${last4}` : `${binPrefix} •••• •••• ${last4}`}
          </p>
          {!compact && (
            <div
              className={`flex items-center gap-3 text-[9px] font-mono uppercase tracking-wider ${
                isLightText ? "text-white/60" : "text-slate-600"
              }`}
            >
              <span>VALID THRU 12/29</span>
              <span>
                {card.custody === "self-custody" ? "ON-CHAIN" : "GLOBAL"}
              </span>
            </div>
          )}
        </div>

        <NetworkMark
          network={network}
          isLightText={isLightText}
          compact={compact}
        />
      </div>
    </div>
  );
}
