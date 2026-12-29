"use client";

import { useEffect, useDeferredValue, useMemo, useState } from "react";
import { track } from "@/lib/events";
import Link from "next/link";
import { m } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  Lock,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { CardCategory, Locale } from "@/types/card";
import type { CardWallItem } from "@/lib/card-catalog";
import { useCatalog, CatalogStatus, type CatalogSeed } from "./CatalogLoader";
import {
  DEFAULT_SPEND,
  RESULTS_PAGE_SIZE as PAGE_SIZE,
  rankCardsByNetReturn,
  type CardEconomicsResult,
} from "@/lib/calculator";
import { UI_COPY, localePath } from "@/lib/i18n";
import { SPRING_PILL } from "@/lib/motion";
import { getAffiliateLink } from "@/config/affiliates";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { CalculatorCard, CardPreview } from "./CalculatorCard";
import type { CardVisualData } from "./CardVisual";
import { NumberFlowGroup, RollingNumber } from "./RollingNumber";

const USD_WHOLE = {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
} as const;
const PCT_TWO = {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
} as const;

interface CalculatorClientProps {
  seed: CatalogSeed;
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

const CATEGORY_OPTIONS: {
  value: CardCategory | "all";
  label: { en: string; zh: string };
}[] = [
  { value: "all", label: { en: "All Cards", zh: "全部类型" } },
  { value: "crypto", label: { en: "Crypto / U-Cards", zh: "加密卡 / U 卡" } },
  { value: "neobank", label: { en: "Neobanks & Credit", zh: "数字银行 / 外卡" } },
  { value: "hk-bank", label: { en: "HK Banks", zh: "港卡" } },
  { value: "brokerage", label: { en: "Brokerage", zh: "券商卡" } },
];

function formatStake(usd: number): string {
  if (usd >= 1_000_000) return `$${(usd / 1_000_000).toFixed(usd % 1_000_000 === 0 ? 0 : 1)}M`;
  if (usd >= 1_000) return `$${Math.round(usd / 1_000)}K`;
  return `$${usd}`;
}

export function CalculatorClient({ seed, locale }: CalculatorClientProps) {
  const [used,setUsed]=useState(false);
  const [desktop, setDesktop] = useState<boolean>();
  useEffect(() => {
    const media = matchMedia("(min-width: 48rem)");
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const catalog = useCatalog(seed.url);
  const cards = catalog.cards ?? seed.initial;
  const t = UI_COPY[locale].calculator;
  const cardT = UI_COPY[locale].card;
  const zh = locale === "zh";

  const [preview, setPreview] = useState<CardVisualData | null>(null);
  const [preset, setPreset] = useState<PresetId>("everyday");
  const [monthlyUsdSpend, setMonthlyUsdSpend] = useState(DEFAULT_SPEND.monthlyUsdSpend);
  const [monthlyNonUsdSpend, setMonthlyNonUsdSpend] = useState(DEFAULT_SPEND.monthlyNonUsdSpend);
  const [needPhysical, setNeedPhysical] = useState(false);
  const [months, setMonths] = useState<12 | 24>(12);
  const [category, setCategory] = useState<CardCategory | "all">("all");
  const [cnOnly, setCnOnly] = useState(false);
  const [excludeHighStake, setExcludeHighStake] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Defer slider & text updates so dragging remains responsive without re-ranking synchronously on every pointer tick.
  const deferredUsd = useDeferredValue(monthlyUsdSpend);
  const deferredNonUsd = useDeferredValue(monthlyNonUsdSpend);
  const deferredQuery = useDeferredValue(searchQuery);

  const ranked = useMemo(
    () =>
      rankCardsByNetReturn(
        cards,
        {
          monthlyUsdSpend: deferredUsd,
          monthlyNonUsdSpend: deferredNonUsd,
          needPhysical,
          months,
        },
        {
          activeOnly: true,
          excludeUnverifiedFees: true,
          excludeHighStake,
          cnOnly,
          category,
          query: deferredQuery,
        }
      ),
    [
      cards,
      deferredUsd,
      deferredNonUsd,
      needPhysical,
      months,
      excludeHighStake,
      cnOnly,
      category,
      deferredQuery,
    ]
  );

  const visibleRows = useMemo(
    () => ranked.slice(0, visibleCount),
    [ranked, visibleCount]
  );
  const remainingCount = Math.max(0, ranked.length - visibleRows.length);
  const totalPeriodSpend = (monthlyUsdSpend + monthlyNonUsdSpend) * months;

  const handlePresetChange = (id: string) => {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPreset(found.id);
    setMonthlyUsdSpend(found.usd);
    setMonthlyNonUsdSpend(found.nonUsd);
    setNeedPhysical(found.physical);
  };

  return (
    <div className="space-y-6">
      {preview && (
        <CardPreview
          card={preview}
          locale={locale}
          onClose={() => setPreview(null)}
        />
      )}

      <CatalogStatus locale={locale} state={catalog} />
      <div onChangeCapture={()=>{if(!used){track("calculator_used");setUsed(true)}}} onClickCapture={()=>{if(!used){track("calculator_used");setUsed(true)}}} inert={!catalog.cards} aria-busy={catalog.loading} className="rounded-2xl surface-card p-4 sm:p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {PRESETS.map((p) => {
              const active = preset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePresetChange(p.id)}
                  className={`relative shrink-0 h-8 rounded-lg px-3 text-xs font-medium bg-zinc-100/80 dark:bg-zinc-800/70 transition-[color,transform] duration-150 active:scale-[0.97] ${
                    active
                      ? "text-white dark:text-zinc-950"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="calc-preset-pill"
                      transition={SPRING_PILL}
                      className="pointer-events-none absolute inset-0 rounded-lg bg-zinc-950 dark:bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10">{p.label[locale]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={zh ? "测算周期" : "Holding horizon"}
              className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-0.5 text-xs font-medium"
            >
              {([12, 24] as const).map((horizon) => {
                const active = months === horizon;
                return (
                  <button
                    key={horizon}
                    type="button"
                    onClick={() => setMonths(horizon)}
                    className={`relative h-7 rounded-md px-2.5 transition-colors ${
                      active
                        ? "text-zinc-950 dark:text-white"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="calc-horizon-pill"
                        transition={SPRING_PILL}
                        className="pointer-events-none absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">
                      {horizon === 12
                        ? zh
                          ? "1 年"
                          : "1 Yr"
                        : zh
                          ? "2 年"
                          : "2 Yrs"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-baseline gap-2 sm:block rounded-xl bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 ring-1 ring-zinc-900/[0.06] dark:ring-white/[0.08]">
              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {months === 12
                  ? zh
                    ? "12 个月总消费"
                    : "12-Mo Spend"
                  : zh
                    ? "24 个月总消费"
                    : "24-Mo Spend"}
              </p>
              <p className="text-base font-bold text-zinc-950 dark:text-white tabular-nums">
                <RollingNumber value={totalPeriodSpend} format={USD_WHOLE} />
              </p>
            </div>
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

        {/* Eligibility & Category Filters */}
        <div className="space-y-3 border-t border-slate-900/10 dark:border-white/10 pt-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Switch
              size="sm"
              color="#6366f1"
              checked={needPhysical}
              onChange={(val) => {
                setPreset("custom");
                setNeedPhysical(val);
                setVisibleCount(PAGE_SIZE);
              }}
              label={
                zh
                  ? "需要实体卡（自动排除纯虚拟卡）"
                  : "Require physical card (hides virtual-only)"
              }
            />
            <Switch
              size="sm"
              color="#10b981"
              checked={excludeHighStake}
              onChange={(val) => {
                setExcludeHighStake(val);
                setVisibleCount(PAGE_SIZE);
              }}
              label={
                zh
                  ? "排除高额锁仓/质押卡"
                  : "Exclude high token-lockup cards"
              }
            />
            <Switch
              size="sm"
              color="#0ea5e9"
              checked={cnOnly}
              onChange={(val) => {
                setCnOnly(val);
                setVisibleCount(PAGE_SIZE);
              }}
              label={zh ? "仅看 CN / 护照友好" : "CN / Passport friendly only"}
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {CATEGORY_OPTIONS.map((opt) => {
                const active = category === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setCategory(opt.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`relative shrink-0 h-8 rounded-lg px-2.5 text-xs font-medium bg-zinc-100/80 dark:bg-zinc-800/70 transition-colors ${
                      active
                        ? "text-white"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="calc-category-pill"
                        transition={SPRING_PILL}
                        className="pointer-events-none absolute inset-0 rounded-lg bg-emerald-600"
                      />
                    )}
                    <span className="relative z-10">{opt.label[locale]}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder={zh ? "在榜单中搜索卡名..." : "Filter ranked cards..."}
                aria-label={zh ? "在榜单中搜索卡名" : "Filter ranked cards"}
                className="h-8 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-zinc-400 dark:focus:border-zinc-600 focus:outline-none"
              />
            </div>
          </div>

          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
            {zh
              ? `已自动剔除已停发、内测候补及费率待核验卡片 · 共 ${catalog.cards ? ranked.length : seed.count} 张可测算活跃卡（当前展示前 ${visibleRows.length} 张）`
              : `Auto-excludes discontinued, waitlist & unverified-fee cards · ${catalog.cards ? ranked.length : seed.count} eligible active cards (showing top ${visibleRows.length})`}
          </p>
        </div>
      </div>

      {ranked.length === 0 ? (
        <div className="rounded-2xl surface-card p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {zh ? "没有符合当前条件的卡片" : "No cards match your current filters"}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {zh
              ? "尝试放宽实体卡、CN 身份或类别限制以查看更多测算结果。"
              : "Try relaxing the physical card, CN eligibility, or category filters."}
          </p>
        </div>
      ) : (
        <>
          <BestPickSpotlight
            row={ranked[0]}
            months={months}
            locale={locale}
            onPreview={setPreview}
          />

          {/* Mobile Card List */}
          {desktop !== true && <div className="space-y-3 md:hidden">
            {visibleRows.map((row, idx) => {
              const isPositive = row.netAnnualUsd >= 0;
              const affiliate = getAffiliateLink(row.card.slug, row.card);
              const applyLabel = affiliate.isSearchFallback
                ? zh
                  ? "搜索官网"
                  : "Find Official"
                : cardT.apply;

              return (
                <article
                  key={row.card.slug}
                  className={`rounded-2xl surface-card p-4 space-y-3 ${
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
                      <CalculatorCard
                        card={row.card}
                        locale={locale}
                        onPreview={setPreview}
                      />
                      <div className="min-w-0">
                        <Link
                          href={localePath(locale, `/cards/${row.card.slug}`)}
                          className="line-clamp-2 break-words text-sm font-bold leading-tight text-slate-950 dark:text-white"
                        >
                          {row.card.name}
                        </Link>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {row.card.rewards.baseCashbackPct}%{" "}
                          {zh ? "基础" : "base"} ·{" "}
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

                  {(idx === 0 || row.hitCashbackCap || row.card.minStakeUsd) && (
                    <div className="flex flex-wrap gap-1.5">
                      {idx === 0 && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                          <Sparkles className="h-2.5 w-2.5" />
                          {zh ? "实算最优" : "Best Net Value"}
                        </span>
                      )}
                      {row.hitCashbackCap && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                          <AlertCircle className="h-2.5 w-2.5" />
                          {t.capHit}
                        </span>
                      )}
                      {row.card.minStakeUsd && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-violet-50 dark:bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-medium text-violet-700 dark:text-violet-300">
                          <Lock className="h-2.5 w-2.5" />
                          {zh
                            ? `需质押 ${formatStake(row.card.minStakeUsd)}`
                            : `${formatStake(row.card.minStakeUsd)} lockup`}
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
                        {months === 12
                          ? t.netAnnual
                          : zh
                            ? "24 个月净收益"
                            : "24-Mo Net Return"}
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
                    <Link
                      href={localePath(locale, `/cards/${row.card.slug}`)}
                      className="inline-flex h-9 flex-1 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                      {cardT.details}
                    </Link>
                    <a
                      href={affiliate.url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-xl bg-zinc-950 dark:bg-zinc-100 px-3 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                    >
                      <span>{applyLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>}

          {/* Desktop Results Table (lightweight DOM without per-row WebGL GlassButtons) */}
          {desktop !== false && <div className="hidden md:block overflow-hidden rounded-2xl surface-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.04] text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-3.5 pl-5 pr-3">{t.rank}</th>
                    <th className="py-3.5 px-3">{zh ? "卡片" : "Card"}</th>
                    <th className="py-3.5 px-3 text-right">{t.totalCashback}</th>
                    <th className="py-3.5 px-3 text-right">{t.totalFees}</th>
                    <th className="py-3.5 px-3 text-right">
                      {months === 12
                        ? t.netAnnual
                        : zh
                          ? "24 个月净收益"
                          : "24-Mo Net Return"}
                    </th>
                    <th className="py-3.5 px-3 text-right">{t.effectiveRate}</th>
                    <th className="py-3.5 pl-3 pr-5 text-right">
                      {zh ? "操作" : "Action"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/10 text-sm">
                  {visibleRows.map((row, idx) => {
                    const isPositive = row.netAnnualUsd >= 0;
                    const affiliate = getAffiliateLink(row.card.slug, row.card);
                    const applyLabel = affiliate.isSearchFallback
                      ? zh
                        ? "搜索官网"
                        : "Find Official"
                      : cardT.apply;

                    return (
                      <tr
                        key={row.card.slug}
                        className={`transition-colors hover:bg-slate-50/80 dark:hover:bg-white/[0.04] ${
                          idx === 0
                            ? "bg-emerald-50/30 dark:bg-emerald-500/[0.06]"
                            : ""
                        }`}
                      >
                        <td className="py-3.5 pl-5 pr-3 font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                          #{idx + 1}
                        </td>

                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-2.5">
                            <CalculatorCard
                              card={row.card}
                              locale={locale}
                              onPreview={setPreview}
                            />
                            <div>
                              <Link
                                href={localePath(
                                  locale,
                                  `/cards/${row.card.slug}`
                                )}
                                className="font-bold text-slate-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                              >
                                {row.card.name}
                              </Link>
                              <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                                <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                                  {row.card.rewards.baseCashbackPct}%{" "}
                                  {zh ? "基础" : "base"} ·{" "}
                                  {row.card.fees.cryptoConversionPct}%+
                                  {row.card.fees.fxNonUsdPct}% FX
                                </span>
                                {row.hitCashbackCap && (
                                  <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                                    <AlertCircle className="h-2.5 w-2.5" />
                                    {t.capHit}
                                  </span>
                                )}
                                {row.card.minStakeUsd && (
                                  <span className="inline-flex items-center gap-0.5 rounded-full bg-violet-50 dark:bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-700 dark:text-violet-300">
                                    <Lock className="h-2.5 w-2.5" />
                                    {zh
                                      ? `锁仓 ${formatStake(row.card.minStakeUsd)}`
                                      : `${formatStake(row.card.minStakeUsd)} stake`}
                                  </span>
                                )}
                                {idx === 0 && (
                                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                                    <Sparkles className="h-2.5 w-2.5" />
                                    {zh ? "实算最优" : "Best Net Value"}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-3 text-right font-mono text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
                          +${row.annualCashback.toFixed(0)}
                        </td>

                        <td className="py-3.5 px-3 text-right font-mono text-rose-600 dark:text-rose-400 tabular-nums">
                          -${row.totalFees.toFixed(0)}
                        </td>

                        <td
                          className={`py-3.5 px-3 text-right font-mono text-base font-bold tabular-nums ${
                            isPositive
                              ? "text-emerald-700 dark:text-emerald-400"
                              : "text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          {isPositive ? "+" : "-"}$
                          {Math.abs(row.netAnnualUsd).toFixed(0)}
                        </td>

                        <td className="py-3.5 px-3 text-right font-mono text-xs tabular-nums">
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

                        <td className="py-3.5 pl-3 pr-5 text-right">
                          <a
                            href={affiliate.url}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-3 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                          >
                            <span>{applyLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>}

          {remainingCount > 0 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                {zh
                  ? `加载更多卡片（剩余 ${remainingCount} 张）`
                  : `Show more cards (${remainingCount} remaining)`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function BestPickSpotlight({
  row,
  months,
  locale,
  onPreview,
}: {
  row: CardEconomicsResult<CardWallItem>;
  months: 12 | 24;
  locale: Locale;
  onPreview: (card: CardVisualData) => void;
}) {
  const t = UI_COPY[locale].calculator;
  const cardT = UI_COPY[locale].card;
  const zh = locale === "zh";
  const isPositive = row.netAnnualUsd >= 0;
  const affiliate = getAffiliateLink(row.card.slug, row.card);
  const applyLabel = affiliate.isSearchFallback
    ? zh
      ? "搜索官网"
      : "Find Official"
    : cardT.apply;

  return (
    <NumberFlowGroup>
      <div className="rounded-2xl surface-card best-value-spotlight p-4 sm:p-5 ring-1 ring-emerald-500/25 dark:ring-emerald-400/25">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <CalculatorCard
              card={row.card}
              locale={locale}
              onPreview={onPreview}
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  #1 {zh ? "当前测算最优" : "Top Net Value"}
                </span>
                {row.hitCashbackCap && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                    <AlertCircle className="h-2.5 w-2.5" />
                    {t.capHit}
                  </span>
                )}
              </div>
              <Link
                href={localePath(locale, `/cards/${row.card.slug}`)}
                className="mt-1 block truncate text-base font-bold text-zinc-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                {row.card.name}
              </Link>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                {row.card.rewards.baseCashbackPct}% {zh ? "基础返现" : "base"} ·{" "}
                {row.card.fees.cryptoConversionPct}%+
                {row.card.fees.fxNonUsdPct}% FX
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
            <div className="grid grid-cols-3 gap-4 sm:gap-6 text-right tabular-nums">
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {t.totalCashback}
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  <RollingNumber
                    value={row.annualCashback}
                    format={USD_WHOLE}
                    prefix="+"
                  />
                </p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {t.totalFees}
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-rose-600 dark:text-rose-400">
                  <RollingNumber
                    value={row.totalFees}
                    format={USD_WHOLE}
                    prefix="-"
                  />
                </p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {months === 12
                    ? t.netAnnual
                    : zh
                      ? "24 个月净收益"
                      : "24-Mo Net"}
                </p>
                <p
                  className={`mt-0.5 font-mono text-base font-bold ${
                    isPositive
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  <RollingNumber
                    value={Math.abs(row.netAnnualUsd)}
                    format={USD_WHOLE}
                    prefix={isPositive ? "+" : "-"}
                  />
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-xs font-semibold tabular-nums ${
                  isPositive
                    ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"
                }`}
              >
                <TrendingUp className="h-3 w-3" />
                <RollingNumber
                  value={Math.abs(row.effectiveNetRatePct)}
                  format={PCT_TWO}
                  prefix={isPositive ? "+" : "-"}
                  suffix="%"
                />
              </span>
              <a
                href={affiliate.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex h-9 items-center gap-1 rounded-xl bg-zinc-950 dark:bg-zinc-100 px-3.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                <span>{applyLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </NumberFlowGroup>
  );
}
