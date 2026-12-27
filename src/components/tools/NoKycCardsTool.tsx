"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import type { CardNetwork, CnEligibility, CustodyType, Locale } from "@/types/card";
import { getAffiliateLink } from "@/config/affiliates";
import { CnEligibilityBadge } from "@/components/StatusPill";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { localePath } from "@/lib/i18n";

export interface LowKycCardItem {
  slug: string;
  name: string;
  issuer: string;
  issuerId?: string;
  network: CardNetwork;
  custody: CustodyType;
  cnEligibility: CnEligibility;
  cnKycNote: string;
  baseCashbackPct: number;
  fxNonUsdPct: number;
  pricingUrl?: string;
  termsUrl?: string;
}

export function NoKycCardsTool({
  cards,
  locale,
}: {
  cards: LowKycCardItem[];
  locale: Locale;
}) {
  const [filterMode, setFilterMode] = useState<"all" | "self-custody" | "cn">(
    "all"
  );
  const filtered = useMemo(() => {
    return cards.filter((c) => {
      if (filterMode === "self-custody") return c.custody === "self-custody";
      if (filterMode === "cn") {
        return (
          c.cnEligibility === "supported" || c.cnEligibility === "passport-only"
        );
      }
      return true;
    });
  }, [cards, filterMode]);

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-toolbar p-5 space-y-4">
        <div className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <p className="leading-relaxed">
            {locale === "zh"
              ? "合规提示：正规 Visa / Mastercard 发卡方按反洗钱要求普遍需要基础身份认证。若你更注重资金控制与低门槛开卡，建议优先筛选链上自托管卡或仅需护照/轻量化认证的卡片，避免使用来源不明的“完全黑卡”。"
              : "Compliance note: Regulated Visa/Mastercard programs generally require basic KYC under AML rules. For maximum privacy and asset control, prioritize self-custody on-chain cards or passport-friendly programs over unregulated anonymous cards."}
          </p>
        </div>

        <GlassTabs
          aria-label="Privacy card filter"
          size="md"
          value={filterMode}
          onValueChange={(v) => setFilterMode(v as "all" | "self-custody" | "cn")}
          options={[
            {
              value: "all",
              label: locale === "zh" ? "全部低门槛/自托管" : "All Low-Friction",
            },
            {
              value: "self-custody",
              label: locale === "zh" ? "链上自托管" : "Self-Custody",
            },
            {
              value: "cn",
              label: locale === "zh" ? "CN / 护照友好" : "CN / Passport Friendly",
            },
          ]}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 24).map((card) => {
          const aff = getAffiliateLink(card.slug, card);
          const actionLabel = aff.isSearchFallback
            ? locale === "zh"
              ? "搜索官网"
              : "Official"
            : locale === "zh"
              ? "查看"
              : "View";
          return (
            <div
              key={card.slug}
              className="flex flex-col rounded-[24px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424] p-5 gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Link
                    href={localePath(locale, `/cards/${card.slug}`)}
                    className="font-bold text-slate-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {card.name}
                  </Link>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {card.network} · {card.custody}
                  </p>
                </div>
                <CnEligibilityBadge status={card.cnEligibility} locale={locale} />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                {card.cnKycNote}
              </p>
              <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {card.baseCashbackPct}% · FX {card.fxNonUsdPct}%
                </span>
                <a
                  href={aff.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-950 dark:bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-zinc-800 dark:hover:bg-emerald-500 transition-colors"
                >
                  <span>{actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
