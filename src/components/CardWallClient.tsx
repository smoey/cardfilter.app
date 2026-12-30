"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@/lib/events";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  GitCompare,
  Plus,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import type {
  CardCategory,
  CardNetwork,
  CustodyType,
  Locale,
  ScenarioSlug,
} from "@/types/card";
import { SCENARIOS } from "@/data/scenarios";
import { UI_COPY, localePath } from "@/lib/i18n";
import { comparePath } from "@/lib/compare-path";
import { SPRING_DOCK, SPRING_PILL, SPRING_POP } from "@/lib/motion";
import {
  buildSubmitCardUrl,
  isFieldUnverified,
  type CardWallItem,
} from "@/lib/card-catalog";
import { getAffiliateLink } from "@/config/affiliates";
import { useFavorites } from "@/hooks/useFavorites";
import { CardVisual } from "./CardVisual";
import { CardStatusBadge, CnEligibilityBadge } from "./StatusPill";
import { FavoriteButton } from "./FavoriteButton";
import { toast } from "@/lib/toast";

import { WALL_PAGE_SIZE as PAGE_SIZE, byVolume } from "@/lib/card-catalog";
import { useCatalog, CatalogStatus, type CatalogSeed } from "./CatalogLoader";

const VALID_CATEGORIES = new Set<CardCategory>([
  "crypto",
  "neobank",
  "hk-bank",
  "brokerage",
]);
const VALID_NETWORKS = new Set<CardNetwork>([
  "Visa",
  "Mastercard",
  "Amex",
  "UnionPay",
  "Discover",
  "JCB",
]);
const VALID_CUSTODIES = new Set<CustodyType>([
  "self-custody",
  "custodial",
  "hybrid",
]);
const VALID_SCENARIOS = new Set<ScenarioSlug>(SCENARIOS.map((s) => s.slug));

interface CardWallClientProps {
  seed: CatalogSeed;
  locale: Locale;
  initialScenario?: ScenarioSlug | "all";
}

type SortKey = "cashback" | "volume" | "lowest-fee";

const CATEGORY_TABS: {
  value: CardCategory | "all";
  label: { en: string; zh: string };
}[] = [
  { value: "all", label: { en: "All Types", zh: "全部类型" } },
  { value: "crypto", label: { en: "Crypto / U-Cards", zh: "加密卡 / U 卡" } },
  { value: "neobank", label: { en: "Neobanks & Credit", zh: "数字银行 / 外卡" } },
  { value: "hk-bank", label: { en: "HK Banks", zh: "港卡" } },
  { value: "brokerage", label: { en: "Brokerage", zh: "券商卡" } },
];

export function CardWallClient({
  seed,
  locale,
  initialScenario = "all",
}: CardWallClientProps) {
  const catalog = useCatalog(seed.url);
  const cards = catalog.cards ?? seed.initial;
  const router = useRouter();
  const t = UI_COPY[locale];

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CardCategory | "all">("all");
  const [scenario, setScenario] = useState<ScenarioSlug | "all">(initialScenario);
  const [network, setNetwork] = useState<"all" | CardNetwork>("all");
  const [custody, setCustody] = useState<"all" | CustodyType>("all");
  const [cnOnly, setCnOnly] = useState(false);
  const [applePayOnly, setApplePayOnly] = useState(false);
  const [aiVerifiedOnly, setAiVerifiedOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [showDiscontinued, setShowDiscontinued] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("volume");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const urlReadyRef = useRef(false);

  const hasDiscontinued = useMemo(
    () => cards.some((c) => c.status === "discontinued"),
    [cards]
  );
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const { favorites, count: favCount, hydrated: favHydrated } = useFavorites();

  // Hydrate filters from URL query string on mount (enables SearchAction ?q=... and shareable links).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    if (qParam) setQuery(qParam);
    const catParam = params.get("category") as CardCategory | null;
    if (catParam && VALID_CATEGORIES.has(catParam)) setCategory(catParam);
    const scenParam = params.get("scenario") as ScenarioSlug | null;
    if (scenParam && VALID_SCENARIOS.has(scenParam)) setScenario(scenParam);
    const netParam = params.get("network") as CardNetwork | null;
    if (netParam && VALID_NETWORKS.has(netParam)) setNetwork(netParam);
    const custParam = params.get("custody") as CustodyType | null;
    if (custParam && VALID_CUSTODIES.has(custParam)) setCustody(custParam);
    if (params.get("cn") === "1") setCnOnly(true);
    if (params.get("applePay") === "1") setApplePayOnly(true);
    if (params.get("ai") === "1") setAiVerifiedOnly(true);
    const sortParam = params.get("sort");
    if (sortParam === "cashback" || sortParam === "lowest-fee" || sortParam === "volume") {
      setSortBy(sortParam);
    }
    urlReadyRef.current = true;
  }, []);

  // Sync active filters back into URL query string without triggering server navigation.
  useEffect(() => {
    if (!urlReadyRef.current || typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "all") params.set("category", category);
    if (scenario !== initialScenario) params.set("scenario", scenario);
    if (network !== "all") params.set("network", network);
    if (custody !== "all") params.set("custody", custody);
    if (cnOnly) params.set("cn", "1");
    if (applePayOnly) params.set("applePay", "1");
    if (aiVerifiedOnly) params.set("ai", "1");
    if (sortBy !== "volume") params.set("sort", sortBy);
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [
    query,
    category,
    scenario,
    initialScenario,
    network,
    custody,
    cnOnly,
    applePayOnly,
    aiVerifiedOnly,
    sortBy,
  ]);

  const indexedCards = useMemo(
    () =>
      cards.map((card) => ({
        card,
        searchText: [
          card.name,
          card.issuer,
          card.network,
          card.custody,
          card.category,
          card.summaryText,
          ...card.supportedAssets,
        ]
          .join(" ")
          .toLowerCase(),
      })),
    [cards]
  );

  const cardBySlug = useMemo(
    () => new Map(cards.map((c) => [c.slug, c])),
    [cards]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<CardCategory | "all", number> = {
      all: 0,
      crypto: 0,
      neobank: 0,
      "hk-bank": 0,
      brokerage: 0,
    };
    for (const c of cards) {
      if (c.status === "discontinued" && !showDiscontinued) continue;
      counts.all++;
      counts[c.category]++;
    }
    return counts;
  }, [cards, showDiscontinued]);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const scenarioOptions = useMemo(
    () => [
      {
        value: "all" as const,
        label: locale === "en" ? "All Live" : "全部活跃",
      },
      ...SCENARIOS.map((s) => ({
        value: s.slug,
        label: s.shortLabel[locale],
      })),
    ],
    [locale]
  );

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list: CardWallItem[] = [];
    for (const { card, searchText } of indexedCards) {
      if (card.status === "discontinued" && !showDiscontinued && !q) continue;
      if (category !== "all" && card.category !== category) continue;
      if (scenario !== "all" && !card.scenarios.includes(scenario)) continue;
      if (network !== "all" && card.network !== network) continue;
      if (custody !== "all" && card.custody !== custody) continue;
      if (
        cnOnly &&
        card.eligibility.cnEligibility !== "supported" &&
        card.eligibility.cnEligibility !== "passport-only"
      ) {
        continue;
      }
      if (applePayOnly && !card.wallets.applePay) continue;
      if (savedOnly && !favoriteSet.has(card.slug)) continue;
      if (
        aiVerifiedOnly &&
        !(
          card.aiSaasMatrix.chatgpt === "verified" &&
          card.aiSaasMatrix.claude === "verified"
        )
      ) {
        continue;
      }
      if (q && !searchText.includes(q)) continue;
      list.push(card);
    }

    return list.sort((a, b) => {
      if (sortBy === "cashback") {
        const aUnv = isFieldUnverified(a, "cashback") ? 1 : 0;
        const bUnv = isFieldUnverified(b, "cashback") ? 1 : 0;
        if (aUnv !== bUnv) return aUnv - bUnv;
        const cbDiff = b.rewards.baseCashbackPct - a.rewards.baseCashbackPct;
        if (cbDiff !== 0) return cbDiff;
        return a.maintenanceTier - b.maintenanceTier;
      }
      if (sortBy === "lowest-fee") {
        const aUnv = isFieldUnverified(a, "fx") ? 1 : 0;
        const bUnv = isFieldUnverified(b, "fx") ? 1 : 0;
        if (aUnv !== bUnv) return aUnv - bUnv;
        const feeA = a.fees.cryptoConversionPct + a.fees.fxNonUsdPct;
        const feeB = b.fees.cryptoConversionPct + b.fees.fxNonUsdPct;
        if (feeA !== feeB) return feeA - feeB;
        return a.maintenanceTier - b.maintenanceTier;
      }
      return byVolume(a, b);
    });
  }, [
    indexedCards,
    query,
    category,
    scenario,
    network,
    custody,
    cnOnly,
    applePayOnly,
    aiVerifiedOnly,
    savedOnly,
    showDiscontinued,
    favoriteSet,
    sortBy,
  ]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    query,
    category,
    scenario,
    network,
    custody,
    cnOnly,
    applePayOnly,
    aiVerifiedOnly,
    savedOnly,
    showDiscontinued,
    sortBy,
  ]);

  const visibleCards = useMemo(
    () => filteredCards.slice(0, visibleCount),
    [filteredCards, visibleCount]
  );
  const remainingCount = Math.max(0, filteredCards.length - visibleCards.length);

  const toggleCompare = (slug: string) => {
    const card = cardBySlug.get(slug);
    if (selectedSlugs.includes(slug)) {
      setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
      if (card) {
        toast.info(
          locale === "zh"
            ? `已移出对比：${card.name}`
            : `Removed ${card.name} from compare`
        );
      }
      return;
    }
    if (selectedSlugs.length >= 4) {
      toast.warning(
        locale === "zh"
          ? "最多同时对比 4 张卡"
          : "You can compare up to 4 cards at once"
      );
      return;
    }
    setSelectedSlugs((prev) =>
      prev.includes(slug) || prev.length >= 4 ? prev : [...prev, slug]
    );
    if (card) {
      toast.success(
        locale === "zh"
          ? `已加入对比：${card.name}`
          : `Added ${card.name} to compare`
      );
    }
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setScenario(initialScenario);
    setNetwork("all");
    setCustody("all");
    setCnOnly(false);
    setApplePayOnly(false);
    setAiVerifiedOnly(false);
    setSavedOnly(false);
    setSortBy("volume");
  };

  const handleGoCompare = () => {
    track("compare_created");
    router.push(localePath(locale, comparePath(selectedSlugs)));
  };

  const hasActiveFilter =
    query !== "" ||
    category !== "all" ||
    scenario !== initialScenario ||
    network !== "all" ||
    custody !== "all" ||
    cnOnly ||
    applePayOnly ||
    aiVerifiedOnly ||
    savedOnly;

  useEffect(()=>{
    if(!catalog.cards || !query.trim())return;
    const timer=setTimeout(()=>{track("search"); if(!filteredCards.length)track("search_no_result")},600);
    return ()=>clearTimeout(timer);
  },[catalog.cards,query,filteredCards.length]);
  const selectClass =
    "h-9 w-full min-w-0 appearance-none rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-2.5 pr-7 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 dark:focus:border-zinc-600 focus:outline-none truncate";

  return (
    <div className="space-y-4 min-w-0">
      <CatalogStatus locale={locale} state={catalog} />
      <div onChange={e=>{if(e.target instanceof HTMLSelectElement)track("filter_used")}} onClick={e=>{if(e.target instanceof Element && e.target.closest("button"))track("filter_used")}} inert={!catalog.cards} aria-busy={catalog.loading} className="rounded-2xl surface-card p-3 sm:p-4 space-y-3 min-w-0">
        {/* Category selector rail (Crypto / Neobank / HK Bank / Brokerage) */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800/80 pb-2.5">
          <div
            role="group"
            aria-label={locale === "zh" ? "卡片品类" : "Card category"}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-0.5 px-0.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(tab.value)}
                  className={`relative shrink-0 inline-flex h-7 items-center gap-1.5 rounded-lg bg-zinc-100/80 dark:bg-zinc-800/70 px-2.5 text-[11px] font-semibold transition-[color,transform] duration-150 active:scale-[0.97] ${
                    active
                      ? "text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="wall-category-pill"
                      transition={SPRING_PILL}
                      className="pointer-events-none absolute inset-0 rounded-lg bg-emerald-600"
                    />
                  )}
                  <span className="relative z-10">{tab.label[locale]}</span>
                  <span
                    className={`relative z-10 tabular-nums text-[10px] ${
                      active
                        ? "text-emerald-100"
                        : "text-zinc-400 dark:text-zinc-500"
                    }`}
                  >
                    {catalog.cards ? categoryCounts[tab.value] : "…"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-row horizontally scrollable scenario pills */}
        <div
          role="tablist"
          aria-label={locale === "zh" ? "场景筛选" : "Scenario filter"}
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-0.5 px-0.5 pb-0.5"
        >
          {scenarioOptions.map((opt) => {
            const active = scenario === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScenario(opt.value)}
                className={`relative shrink-0 h-8 rounded-lg bg-zinc-100/80 dark:bg-zinc-800/70 px-3 text-xs font-medium transition-[color,transform] duration-150 active:scale-[0.97] ${
                  active
                    ? "text-white dark:text-zinc-950"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="wall-scenario-pill"
                    transition={SPRING_PILL}
                    className="pointer-events-none absolute inset-0 rounded-lg bg-zinc-950 dark:bg-zinc-100"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search + 3 compact selects in one crisp responsive grid */}
        <div className="grid grid-cols-3 gap-2 md:grid-cols-12">
          <div className="relative col-span-3 md:col-span-5 min-w-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              id="card-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.filters.searchPlaceholder}
              aria-label={locale === "zh" ? "关键词搜索" : "Search cards"}
              className="h-9 w-full min-w-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-8 text-xs text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-400 dark:focus:border-zinc-600 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={locale === "zh" ? "清空搜索" : "Clear search"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="relative col-span-1 md:col-span-2 min-w-0">
            <select
              aria-label={locale === "zh" ? "卡组织" : "Network"}
              value={network}
              onChange={(e) =>
                setNetwork(e.target.value as "all" | CardNetwork)
              }
              className={selectClass}
            >
              <option value="all">
                {locale === "zh" ? "卡组织" : "Network"}
              </option>
              <option value="Visa">Visa</option>
              <option value="Mastercard">Mastercard</option>
              <option value="Amex">Amex</option>
              <option value="UnionPay">UnionPay</option>
              <option value="JCB">JCB</option>
              <option value="Discover">Discover</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          </div>

          <div className="relative col-span-1 md:col-span-2 min-w-0">
            <select
              aria-label={locale === "zh" ? "托管模式" : "Custody"}
              value={custody}
              onChange={(e) =>
                setCustody(e.target.value as "all" | CustodyType)
              }
              className={selectClass}
            >
              <option value="all">
                {locale === "zh" ? "托管模式" : "Custody"}
              </option>
              <option value="self-custody">{t.filters.selfCustody}</option>
              <option value="custodial">{t.filters.custodial}</option>
              <option value="hybrid">{t.filters.hybrid}</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          </div>

          <div className="relative col-span-1 md:col-span-3 min-w-0">
            <select
              aria-label={t.filters.sortLabel}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className={selectClass}
            >
              <option value="volume">{t.filters.sortVolume}</option>
              <option value="cashback">{t.filters.sortNet}</option>
              <option value="lowest-fee">{t.filters.sortLowestFee}</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          </div>
        </div>

        {/* Compact toggle chips + result count */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              {
                active: aiVerifiedOnly,
                onClick: () => setAiVerifiedOnly((v) => !v),
                label: locale === "zh" ? "AI 订阅支持" : "ChatGPT/Claude",
              },
              {
                active: cnOnly,
                onClick: () => setCnOnly((v) => !v),
                label: locale === "zh" ? "CN 友好" : "CN Friendly",
              },
              {
                active: applePayOnly,
                onClick: () => setApplePayOnly((v) => !v),
                label: "Apple Pay",
              },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                aria-pressed={chip.active}
                onClick={chip.onClick}
                className={`inline-flex h-7 items-center gap-1 rounded-md border px-2.5 text-[11px] font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ${
                  chip.active
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : "border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                {chip.active && <Check className="h-3 w-3" />}
                <span>{chip.label}</span>
              </button>
            ))}

            <button
              type="button"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((v) => !v)}
              className={`inline-flex h-7 items-center gap-1 rounded-md border px-2.5 text-[11px] font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ${
                savedOnly
                  ? "border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                  : "border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700"
              }`}
            >
              <Bookmark
                className={`h-3 w-3 ${
                  savedOnly || (favHydrated && favCount > 0)
                    ? "fill-amber-500 text-amber-500"
                    : ""
                }`}
              />
              <span>
                {locale === "zh" ? "已收藏" : "Saved"}
                {favHydrated && favCount > 0 ? ` (${favCount})` : ""}
              </span>
            </button>

            {hasDiscontinued && (
              <button
                type="button"
                aria-pressed={showDiscontinued}
                onClick={() => setShowDiscontinued((v) => !v)}
                className={`inline-flex h-7 items-center gap-1 rounded-md border px-2.5 text-[11px] font-medium transition-colors ${
                  showDiscontinued
                    ? "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                    : "border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                {locale === "zh" ? "含已停发卡" : "Include Discontinued"}
              </button>
            )}

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                <RotateCcw className="h-3 w-3" />
                {t.filters.reset}
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={buildSubmitCardUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-800 px-2 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              <Plus className="h-3 w-3" />
              <span>{locale === "zh" ? "提交新卡" : "Submit Card"}</span>
            </a>
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
              {t.filters.showing}{" "}
              <strong className="text-zinc-950 dark:text-zinc-100">
                {catalog.cards ? filteredCards.length : seed.count}
              </strong>{" "}
              {t.filters.cardsUnit}
            </span>
          </div>
        </div>
      </div>

      {/* Card Grid: strict min-w-0 columns, tight padding, zero horizontal overflow */}
      {visibleCards.length === 0 ? (
        <div className="rounded-2xl surface-card p-8 text-center space-y-3">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {locale === "zh"
              ? "没有匹配当前筛选条件的卡片"
              : "No cards match your current filters"}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.filters.reset}</span>
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCards.map((card, idx) => {
          const isSelected = selectedSlugs.includes(card.slug);
          const affiliate = getAffiliateLink(card.slug, card);
          const combinedFx = card.fees.cryptoConversionPct + card.fees.fxNonUsdPct;

          return (
            <article
              key={card.slug}
              className={`group flex min-w-0 flex-col rounded-2xl p-3.5 sm:p-4 surface-card-interactive ${
                idx >= 6 ? "cv-auto " : ""
              }${
                isSelected
                  ? "ring-2 ring-emerald-500/70 dark:ring-emerald-400/70"
                  : ""
              }`}
            >
              {/* Visual Card Artwork (concentric 12px radius inside 16px card) */}
              <Link
                prefetch={false}
                href={`${localePath(locale, `/cards/${card.slug}`)}`}
                className="block w-full min-w-0 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-0.5 active:scale-[0.985]"
              >
                <CardVisual card={card} />
              </Link>

              {/* Header badges + Quick Bookmark */}
              <div className="mt-3 flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-1.5 min-w-0 truncate">
                  <CardStatusBadge status={card.status} locale={locale} />
                  <CnEligibilityBadge
                    status={card.eligibility.cnEligibility}
                    locale={locale}
                  />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    {card.verifiedAt ?? (locale === "zh" ? "待核验" : "Not reviewed")}
                  </span>
                  <FavoriteButton
                    slug={card.slug}
                    name={card.name}
                    locale={locale}
                    variant="icon"
                  />
                </div>
              </div>

              {/* Title + Summary */}
              <div className="mt-2.5 min-w-0">
                <div className="flex items-baseline justify-between gap-2 min-w-0">
                  <Link
                    prefetch={false}
                    href={`${localePath(locale, `/cards/${card.slug}`)}`}
                    className="truncate text-[15px] font-bold text-zinc-950 dark:text-zinc-50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {card.name}
                  </Link>
                  <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                    {card.custody === "self-custody"
                      ? t.filters.selfCustody
                      : card.custody === "hybrid"
                        ? t.filters.hybrid
                        : t.filters.custodial}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
                  {card.summaryText}
                </p>
              </div>

              {/* Key Metrics Grid (tight concentric 10px container) */}
              <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 p-2.5 ring-1 ring-zinc-900/[0.05] dark:ring-white/[0.06]">
                <div className="min-w-0">
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    {t.card.baseCashback}
                  </p>
                  <p className="mt-0.5 text-[13px] font-bold text-emerald-700 dark:text-emerald-400 tabular-nums truncate">
                    {isFieldUnverified(card, "cashback") ? (
                      <span className="text-zinc-400 dark:text-zinc-500 font-medium">
                        {locale === "zh" ? "待核验" : "TBD"}
                      </span>
                    ) : (
                      <>
                        {card.rewards.baseCashbackPct}%
                        {card.rewards.maxCashbackPct >
                          card.rewards.baseCashbackPct && (
                          <span className="ml-1 text-[10px] font-normal text-zinc-500 dark:text-zinc-400">
                            ({t.card.upTo} {card.rewards.maxCashbackPct}%)
                          </span>
                        )}
                      </>
                    )}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    {t.card.fxConv}
                  </p>
                  <p className="mt-0.5 text-[13px] font-bold text-zinc-900 dark:text-zinc-100 tabular-nums truncate">
                    {isFieldUnverified(card, "fx") ? (
                      <span className="text-zinc-400 dark:text-zinc-500 font-medium">
                        {locale === "zh" ? "待核验" : "TBD"}
                      </span>
                    ) : (
                      <>
                        {card.fees.cryptoConversionPct}%+{card.fees.fxNonUsdPct}%
                        <span className="ml-1 text-[10px] font-normal text-zinc-400 dark:text-zinc-500">
                          ({combinedFx.toFixed(1)}%)
                        </span>
                      </>
                    )}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    {t.card.annualFee}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                    {isFieldUnverified(card, "annualFee")
                      ? locale === "zh"
                        ? "待核验"
                        : "TBD"
                      : card.fees.annualFeeUsd === 0
                        ? t.card.free
                        : `$${card.fees.annualFeeUsd}/yr`}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    {t.card.virtualFee}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                    {isFieldUnverified(card, "issuance")
                      ? locale === "zh"
                        ? "待核验"
                        : "TBD"
                      : card.fees.virtualIssuanceUsd === 0
                        ? t.card.free
                        : `$${card.fees.virtualIssuanceUsd}`}
                  </p>
                </div>
              </div>

              {/* Compact compatibility tags */}
              <div className="mt-2.5 flex flex-wrap gap-1 text-[10px]">
                {card.aiSaasMatrix.chatgpt === "verified" && (
                  <span className="rounded-md bg-zinc-100 dark:bg-zinc-800/90 px-2 py-0.5 font-medium text-zinc-700 dark:text-zinc-300">
                    ChatGPT / Claude ✓
                  </span>
                )}
                {card.wallets.applePay && (
                  <span className="rounded-md bg-zinc-100 dark:bg-zinc-800/90 px-2 py-0.5 font-medium text-zinc-700 dark:text-zinc-300">
                    Apple Pay ✓
                  </span>
                )}
                {card.wallets.alipayWechat === "verified" && (
                  <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-400">
                    {locale === "en" ? "Alipay/WeChat ✓" : "微信/支付宝 ✓"}
                  </span>
                )}
              </div>

              {/* Crisp, zero-overflow 3-button action row */}
              <div className="mt-auto pt-3 flex items-center gap-1.5 min-w-0">
                <button
                  type="button"
                  onClick={() => toggleCompare(card.slug)}
                  className={`inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border px-2 text-xs font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ${
                    isSelected
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {isSelected ? (
                    <Check className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <GitCompare className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="truncate">
                    {isSelected ? t.card.addedCompare : t.card.addCompare}
                  </span>
                </button>

                <Link
                  prefetch={false}
                  href={`${localePath(locale, `/cards/${card.slug}`)}`}
                  className="inline-flex h-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-[background-color,transform] duration-150 active:scale-[0.97] shrink-0"
                >
                  {t.card.details}
                </Link>

                <a
                  href={affiliate.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex h-8 items-center justify-center gap-1 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-3 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-[background-color,transform] duration-150 active:scale-[0.97] shrink-0"
                >
                  <span>
                    {affiliate.isSearchFallback
                      ? locale === "zh"
                        ? "搜索官网"
                        : "Official"
                      : t.card.apply}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
      )}

      {/* Progressive Pagination Footer (keeps initial DOM < 1,000 nodes) */}
      {filteredCards.length > PAGE_SIZE && (
        <div className="flex flex-col items-center justify-center gap-2.5 pt-2">
          <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            {locale === "zh"
              ? `已展示 ${visibleCards.length} / ${filteredCards.length} 张卡片`
              : `Showing ${visibleCards.length} of ${filteredCards.length} cards`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {remainingCount > 0 ? (
              <>
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-4 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-[background-color,transform] duration-150 active:scale-[0.97]"
                >
                  <span>
                    {locale === "zh"
                      ? `加载更多 (+${Math.min(PAGE_SIZE, remainingCount)})`
                      : `Load ${Math.min(PAGE_SIZE, remainingCount)} more`}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredCards.length)}
                  className="inline-flex h-9 items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-[background-color,transform] duration-150 active:scale-[0.97]"
                >
                  {locale === "zh"
                    ? `显示全部 (${filteredCards.length})`
                    : `Show all (${filteredCards.length})`}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(PAGE_SIZE)}
                className="inline-flex h-9 items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                {locale === "zh" ? `收起至前 ${PAGE_SIZE} 张` : `Collapse to ${PAGE_SIZE}`}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Floating Compare Dock (crisp monochrome surface above mobile bottom bar) */}
      <div className="pointer-events-none fixed bottom-[var(--dock-clearance)] max-md:in-[html[data-nav-keyboard]]:hidden md:bottom-4 inset-x-0 z-50 flex justify-center px-3">
        <AnimatePresence>
          {selectedSlugs.length > 0 && (
            <m.div
              key="compare-dock"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={SPRING_DOCK}
              className="pointer-events-auto w-full max-w-xl rounded-xl surface-card p-3 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex w-full items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar md:w-auto md:flex-wrap">
                  <span className="shrink-0 text-xs font-semibold text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {selectedSlugs.length} {t.compareBar.selected}
                  </span>
                  <AnimatePresence mode="popLayout" initial={false}>
                    {selectedSlugs.map((slug) => {
                      const c = cardBySlug.get(slug);
                      if (!c) return null;
                      return (
                        <m.span
                          key={slug}
                          layout
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={SPRING_POP}
                          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-1.5 md:py-0.5 text-xs font-medium text-zinc-900 dark:text-zinc-100"
                        >
                          {c.name}
                          <button
                            type="button"
                            onClick={() => toggleCompare(slug)}
                            className="relative text-zinc-500 hover:text-zinc-950 dark:hover:text-white after:absolute after:-inset-2"
                            aria-label={`Remove ${c.name}`}
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </m.span>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 max-md:w-full max-md:[&>button]:h-10 max-md:[&>button:last-child]:flex-1">
                  <button
                    type="button"
                    onClick={() => setSelectedSlugs([])}
                    className="h-8 rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    {t.compareBar.clear}
                  </button>
                  <button
                    type="button"
                    disabled={selectedSlugs.length < 2}
                    onClick={handleGoCompare}
                    className="h-8 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-40"
                  >
                    {t.compareBar.compareNow}
                  </button>
                </div>
              </div>
              {selectedSlugs.length < 2 && (
                <p className="mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                  {t.compareBar.hint}
                </p>
              )}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
