"use client";

import { SITE_CONFIG } from "@/config/site";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  showBadge?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 26, text: "text-sm" },
  md: { box: 30, text: "text-[15px]" },
  lg: { box: 38, text: "text-lg" },
};

/**
 * Animated geometric SVG mark for CardFilter:
 * A precision payment card housing 3 live filter sliders + an emerald verified focal node.
 * Motion is interruptible CSS transition on hover + ultra-subtle ambient pulse, respecting reduced-motion.
 */
export function BrandLogo({
  size = "md",
  showWordmark = true,
  showBadge = false,
  className = "",
}: BrandLogoProps) {
  const { box, text } = SIZE_MAP[size];

  return (
    <span
      className={`group/logo inline-flex items-center gap-2 select-none ${className}`}
    >
      <svg
        width={box}
        height={box}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 overflow-visible"
      >
        <defs>
          <linearGradient
            id="cf-logo-sheen"
            x1="0"
            y1="0"
            x2="32"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          <clipPath id="cf-card-clip">
            <rect x="2.5" y="4.5" width="27" height="23" rx="6.5" />
          </clipPath>
        </defs>

        {/* Base card body */}
        <rect
          x="2.5"
          y="4.5"
          width="27"
          height="23"
          rx="6.5"
          className="fill-zinc-950 dark:fill-zinc-100 transition-colors duration-200"
        />

        {/* Diagonal specular sheen sweep on hover */}
        <g clipPath="url(#cf-card-clip)">
          <rect
            x="-28"
            y="0"
            width="22"
            height="32"
            transform="skewX(-20)"
            fill="url(#cf-logo-sheen)"
            className="text-white dark:text-zinc-950 transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover/logo:translate-x-[68px]"
          />
        </g>

        {/* Precision inner hairline */}
        <rect
          x="3.25"
          y="5.25"
          width="25.5"
          height="21.5"
          rx="5.75"
          strokeWidth="1"
          className="stroke-white/15 dark:stroke-zinc-950/15"
        />

        {/* 3 Filter Tracks (horizontal lines representing Card + Filter) */}
        <g
          strokeWidth="1.8"
          strokeLinecap="round"
          className="stroke-white/40 dark:stroke-zinc-950/35"
        >
          <line x1="8" y1="11.5" x2="24" y2="11.5" />
          <line x1="8" y1="16" x2="24" y2="16" />
          <line x1="8" y1="20.5" x2="24" y2="20.5" />
        </g>

        {/* Active Top Filter Node (glides right on hover) */}
        <circle
          cx="13"
          cy="11.5"
          r="2.2"
          className="fill-white dark:fill-zinc-950 cf-node-1 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover/logo:translate-x-[6px]"
        />

        {/* Signature Emerald Center Filter Node (glides left on hover) */}
        <circle
          cx="20"
          cy="16"
          r="2.45"
          className="fill-emerald-400 dark:fill-emerald-600 cf-node-2 transition-transform duration-300 delay-[40ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover/logo:-translate-x-[6.5px]"
        />

        {/* Bottom Filter Node (glides right on hover) */}
        <circle
          cx="11.5"
          cy="20.5"
          r="2.2"
          className="fill-white/85 dark:fill-zinc-950/85 cf-node-3 transition-transform duration-300 delay-[80ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover/logo:translate-x-[8.5px]"
        />
      </svg>

      {showWordmark && (
        <span
          className={`${text} font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-none`}
        >
          {SITE_CONFIG.brandName}
        </span>
      )}

      {showBadge && (
        <span className="hidden sm:inline-flex items-center rounded-md bg-emerald-500/12 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 leading-none">
          2026
        </span>
      )}
    </span>
  );
}
