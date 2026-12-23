"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";
import type { CryptoCard, Locale } from "@/types/card";
import { rankCardsByNetReturn } from "@/lib/calculator";
import { UI_COPY, localePath } from "@/lib/i18n";
import { getAffiliateLink } from "@/config/affiliates";
import {
  GlassButton,
  GlassCard,
  GlassTabs,
} from "@/components/liquid-glass";
import { CalculatorCard, CardPreview } from "./CalculatorCard";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";

interface CalculatorClientProps {
  cards: CryptoCard[];
  locale: Locale;
}

type PresetId = "ai" | "everyday" | "nomad" | "whale" | "custom";

const PRESETS: {
  id: Exclude<PresetId, "custom">;
  label: { en: string; zh: string };
  usd: number;
  nonUsd: number;
  physical: boolean;
}[] = [
  {
    id: "ai",
    label: { en: "AI Subscriber", zh: "AI 订阅党" },
    usd: 150,
    nonUsd: 0,
    physical: false,
  },
  {
    id: "everyday",
    label: { en: "Everyday Mix", zh: "日常混合" },
    usd: 1200,
    nonUsd: 500,
    physical: false,
  },
  {
    id: "nomad",
    label: { en: "Global Nomad", zh: "全球旅居" },
    usd: 1000,
    nonUsd: 2000,
    physical: true,
  },
  {
    id: "whale",
    label: { en: "Heavy Spender", zh: "大额高频" },
    usd: 3500,
    nonUsd: 1500,
    physical: true,
  },
];

export function CalculatorClient({ cards, locale }: CalculatorClientProps) {
  const t = UI_COPY[locale].calculator;
  const cardT = UI_COPY[locale].card;

  const [preview, setPreview] = useState<CryptoCard | null>(null);
  const [preset, setPreset] = useState<PresetId>("everyday");
  const [monthlyUsdSpend, setMonthlyUsdSpend] = useState(1200);
  const [monthlyNonUsdSpend, setMonthlyNonUsdSpend] = useState(500);
  const [needPhysical, setNeedPhysical] = useState(false);

  const ranked = useMemo(
    () =>
      rankCardsByNetReturn(cards, {
        monthlyUsdSpend,
        monthlyNonUsdSpend,
        needPhysical,
        months: 12,
      }),
    [cards, monthlyUsdSpend, monthlyNonUsdSpend, needPhysical]
  );

  const annualSpend = (monthlyUsdSpend + monthlyNonUsdSpend) * 12;

  const handlePresetChange = (id: string) => {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPreset(found.id);
    setMonthlyUsdSpend(found.usd);
    setMonthlyNonUsdSpend(found.nonUsd);
    setNeedPhysical(found.physical);
  };

  return (
    <div className="space-y-8">
      {preview && (
        <CardPreview card={preview} locale={locale} onClose={() => setPreview(null)} />
      )}
      {/* Crisp Controls Panel */}
      <div className="rounded-2xl surface-card p-4 sm:p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {PRESETS.map((p) => {
              const active = preset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePresetChange(p.id)}
                  className={`shrink-0 h-8 rounded-lg px-3 text-xs font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
                    active
                      ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                      : "bg-zinc-100/80 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                  }`}
                >
                  {p.label[locale]}
                </button>
              );
            })}
          </div>

          <div className="flex items-baseline justify-between sm:block rounded-xl bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 ring-1 ring-zinc-900/[0.06] dark:ring-white/[0.08] shrink-0">
            <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              {locale === "en" ? "12-Month Spend" : "预计年总消费"}
            </p>
            <p className="text-base font-bold text-zinc-950 dark:text-white tabular-nums">
              ${annualSpend.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 pt-2">
          <div className="space-y-1">
            <RangeSlider
              label={`${t.usdSpendLabel} (USD/mo)`}
              min={0}
              max={10000}
              step={50}
              value={monthlyUsdSpend}
              onChange={(val) => {
                setPreset("custom");
                setMonthlyUsdSpend(val);
              }}
              size="md"
              color="#6366f1"
            />
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums max-w-md px-1">
              <span>$0</span>
              <span>$2,500</span>
              <span>$5,000</span>
              <span>$10,000</span>
            </div>
          </div>

          <div className="space-y-1">
            <RangeSlider
              label={`${t.nonUsdSpendLabel} (USD/mo)`}
              min={0}
              max={5000}
              step={50}
              value={monthlyNonUsdSpend}
              onChange={(val) => {
                setPreset("custom");
                setMonthlyNonUsdSpend(val);
              }}
              size="md"
              color="#10b981"
            />
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums max-w-md px-1">
              <span>$0</span>
              <span>$1,000</span>
              <span>$2,500</span>
              <span>$5,000</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-900/10 dark:border-white/10 pt-4">
          <Switch
            size="md"
            color="#6366f1"
            checked={needPhysical}
            onChange={(val) => {
              setPreset("custom");
              setNeedPhysical(val);
            }}
            label={t.physicalToggle}
          />
        </div>
      </div>

      {/* Mobile Card List (zero horizontal scroll on phones) */}
      <div className="space-y-3 md:hidden">
        {ranked.map((row, idx) => {
          const isPositive = row.netAnnualUsd >= 0;
          const affiliate = getAffiliateLink(row.card.slug, row.card);

          return (
            <article
              key={row.card.slug}
              className={`rounded-[22px] surface-card p-4 space-y-3 ${
                idx === 0
                  ? "ring-2 ring-emerald-500/40 dark:ring-emerald-400/40"
                  : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    #{idx + 1}
                  </span>
                  <CalculatorCard card={row.card} locale={locale} onPreview={setPreview} />
                  <div className="min-w-0">
                    <Link
                      href={`${localePath(locale, `/cards/${row.card.slug}`)}`}
                      className="line-clamp-2 break-words text-sm font-bold leading-tight text-slate-950 dark:text-white"
                    >
                      {row.card.name}
                    </Link>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {row.card.rewards.baseCashbackPct}%{" "}
                      {locale === "en" ? "base" : "基础"} ·{" "}
                      {row.card.fees.cryptoConversionPct}%+
                      {row.card.fees.fxNonUsdPct}% FX
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums ${
                    isPositive
                      ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  <TrendingUp className="h-3 w-3" />
                  {isPositive ? "+" : ""}
                  {row.effectiveNetRatePct.toFixed(2)}%
                </span>
              </div>

              {(idx === 0 || row.hitCashbackCap) && (
                <div className="flex flex-wrap gap-1.5">
                  {idx === 0 && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                      <Sparkles className="h-2.5 w-2.5" />
                      {locale === "en" ? "Best Net Value" : "实算最优"}
                    </span>
                  )}
                  {row.hitCashbackCap && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                      <AlertCircle className="h-2.5 w-2.5" />
                      {t.capHit}
                    </span>
                  )}
                </div>
              )}

              <div className="grid grid-cols-3 gap-2 rounded-[14px] bg-slate-50/90 dark:bg-white/[0.04] p-2.5 text-center ring-1 ring-slate-900/[0.05] dark:ring-white/[0.08]">
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    {t.totalCashback}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    +${row.annualCashback.toFixed(0)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    {t.totalFees}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
                    -${row.totalFees.toFixed(0)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    {t.netAnnual}
                  </p>
                  <p
                    className={`mt-0.5 font-mono text-sm font-bold tabular-nums ${
                      isPositive
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {isPositive ? "+" : "-"}$
                    {Math.abs(row.netAnnualUsd).toFixed(0)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <GlassButton asChild size="sm" material="clear" className="flex-1">
                  <Link href={`${localePath(locale, `/cards/${row.card.slug}`)}`}>
                    {cardT.details}
                  </Link>
                </GlassButton>
                <GlassButton
                  asChild
                  size="sm"
                  material="tinted"
                  icon={<ArrowUpRight />}
                  className="flex-1 bg-slate-950 text-white dark:bg-indigo-500 dark:text-white"
                >
                  <a
                    href={affiliate.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                  >
                    {cardT.apply}
                  </a>
                </GlassButton>
              </div>
            </article>
          );
        })}
      </div>

      {/* Desktop Results Table (plain elevated panel with glass action buttons) */}
      <div className="hidden md:block overflow-hidden rounded-[24px] surface-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.04] text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3.5 pl-5 pr-3">{t.rank}</th>
                <th className="py-3.5 px-3">
                  {locale === "en" ? "Card" : "卡片"}
                </th>
                <th className="py-3.5 px-3 text-right">{t.totalCashback}</th>
                <th className="py-3.5 px-3 text-right">{t.totalFees}</th>
                <th className="py-3.5 px-3 text-right">{t.netAnnual}</th>
                <th className="py-3.5 px-3 text-right">{t.effectiveRate}</th>
                <th className="py-3.5 pl-3 pr-5 text-right">
                  {locale === "en" ? "Action" : "操作"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10 text-sm">
              {ranked.map((row, idx) => {
                const isPositive = row.netAnnualUsd >= 0;
                const affiliate = getAffiliateLink(row.card.slug, row.card);

                return (
                  <tr
                    key={row.card.slug}
                    className={`transition-colors hover:bg-slate-50/80 dark:hover:bg-white/[0.04] ${
                      idx === 0 ? "bg-emerald-50/30 dark:bg-emerald-500/[0.06]" : ""
                    }`}
                  >
                    <td className="py-4 pl-5 pr-3 font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      #{idx + 1}
                    </td>

                    <td className="py-4 px-3">
                      <div className="flex items-center gap-2.5">
                        <CalculatorCard card={row.card} locale={locale} onPreview={setPreview} />
                        <div>
                          <Link
                            href={`${localePath(locale, `/cards/${row.card.slug}`)}`}
                            className="font-bold text-slate-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
                          >
                            {row.card.name}
                          </Link>
                          <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {row.card.rewards.baseCashbackPct}%{" "}
                              {locale === "en" ? "base" : "基础"} ·{" "}
                              {row.card.fees.cryptoConversionPct}%+
                              {row.card.fees.fxNonUsdPct}% FX
                            </span>
                            {row.hitCashbackCap && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                                <AlertCircle className="h-2.5 w-2.5" />
                                {t.capHit}
                              </span>
                            )}
                            {idx === 0 && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                                <Sparkles className="h-2.5 w-2.5" />
                                {locale === "en" ? "Best Net Value" : "实算最优"}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-3 text-right font-mono text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
                      +${row.annualCashback.toFixed(0)}
                    </td>

                    <td className="py-4 px-3 text-right font-mono text-rose-600 dark:text-rose-400 tabular-nums">
                      -${row.totalFees.toFixed(0)}
                    </td>

                    <td
                      className={`py-4 px-3 text-right font-mono text-base font-bold tabular-nums ${
                        isPositive
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {isPositive ? "+" : "-"}$
                      {Math.abs(row.netAnnualUsd).toFixed(0)}
                    </td>

                    <td className="py-4 px-3 text-right font-mono text-xs tabular-nums">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold ${
                          isPositive
                            ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"
                        }`}
                      >
                        <TrendingUp className="h-3 w-3" />
                        {isPositive ? "+" : ""}
                        {row.effectiveNetRatePct.toFixed(2)}%
                      </span>
                    </td>

                    <td className="py-4 pl-3 pr-5 text-right">
                      <GlassButton
                        asChild
                        size="sm"
                        material="tinted"
                        icon={<ArrowUpRight />}
                        className="bg-slate-950 text-white dark:bg-indigo-500 dark:text-white"
                      >
                        <a
                          href={affiliate.url}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                        >
                          {cardT.apply}
                        </a>
                      </GlassButton>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
