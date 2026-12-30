import { wallSeed } from "@/lib/catalog-server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Calculator, Clock, GitCompare } from "lucide-react";
import { CRYPTO_CARDS, POPULAR_COMPARE_PAIRS, getCardBySlug } from "@/data/cards";
import { CARD_ARTWORK_BY_SLUG } from "@/data/card-artworks";
import { GUIDE_ARTICLES, GUIDE_CATEGORIES } from "@/data/guides";
import { getCatalogStats } from "@/lib/card-catalog";
import { isValidLocale, UI_COPY, localePath } from "@/lib/i18n";
import {
  buildDatasetSchema,
  buildFaqSchema,
  buildHomeFaqs,
  buildItemListSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CardWallClient } from "@/components/CardWallClient";
import { HeroDeck } from "@/components/HeroDeck";
import { ToolsGrid } from "@/components/ToolsGrid";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const t = UI_COPY[locale];
  const stats = getCatalogStats(CRYPTO_CARDS);
  const seed = wallSeed(locale);
  const totalVolumeM = Math.round(
    CRYPTO_CARDS.reduce((acc, c) => acc + (c.monthlyVolumeUsd ?? 0), 0) /
      1_000_000
  );
  const lastUpdated =
    GUIDE_ARTICLES.reduce(
      (max, g) => (g.updatedAt > max ? g.updatedAt : max),
      "2026-12-01"
    );
  const homeFaqs = buildHomeFaqs(locale, stats);
  const datasetSchema = buildDatasetSchema(locale, {
    totalCards: stats.totalCards,
    activeCards: stats.activeCards,
    totalIssuers: stats.totalIssuers,
    lastUpdated,
  });
  const topCardsSchema = buildItemListSchema({
    name:
      locale === "zh"
        ? "CardFilter 热门活跃加密卡与 U 卡"
        : "Top Audited Crypto & Global Cards on CardFilter",
    description: t.hero.subtitle,
    url: localePath(locale, "/"),
    items: seed.initial.slice(0, 10).map((c) => ({
      name: c.name,
      url: localePath(locale, `/cards/${c.slug}`),
    })),
  });
  const faqSchema = buildFaqSchema(homeFaqs);

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={[datasetSchema, topCardsSchema, faqSchema]} />
      <section className="lg-backdrop-hero overflow-hidden rounded-3xl px-5 pb-5 pt-6 sm:px-8 sm:pt-8">
        <div className="grid items-center gap-4 md:grid-cols-[1.1fr_1fr]">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="mt-3 text-[clamp(1.75rem,3.65vw,2.75rem)] font-extrabold tracking-[-0.045em] text-zinc-950 dark:text-zinc-50 leading-tight">
              {t.hero.title}{" "}
              <span className="block text-emerald-600 dark:text-emerald-400">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="mt-3 max-w-md text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center mt-5 gap-2">
              <Link href={localePath(locale,"/match")} className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-300 px-4 text-sm font-bold text-zinc-950 hover:bg-emerald-200 active:scale-[.98]">
                {locale==="zh"?"智能选卡":"Find my card"} <ArrowRight size={16}/>
              </Link>
              <Link
                href={`${localePath(locale, "/calculator")}`}
                className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-zinc-950 dark:bg-zinc-100 px-3.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-[background-color,transform] duration-150 active:scale-[0.97]"
              >
                <Calculator className="h-3.5 w-3.5" />
                <span>{t.hero.ctaCalculator}</span>
              </Link>
              <Link
                href={`${localePath(locale, "/compare")}`}
                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-[background-color,transform] duration-150 active:scale-[0.97]"
              >
                <GitCompare className="h-3.5 w-3.5" />
                <span>{t.hero.ctaCompare}</span>
              </Link>
            </div>
          </div>
          <HeroDeck
            locale={locale}
            cards={["bitget-wallet-card", "etherfi-cash", "bybit-card"].map((slug) => {
              const { name, network } = getCardBySlug(slug)!;
              return { slug, name, network, artwork: CARD_ARTWORK_BY_SLUG[slug] };
            })}
          />
        </div>

        {/* Inline compact KPI strip — scales automatically from 80 to 600+ cards */}
        <div className="relative mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-zinc-200/70 dark:border-zinc-800/80 pt-3.5">
          <div className="min-w-0">
            <p className="text-base sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
              {stats.totalCards}
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
              {t.hero.statCards}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-base sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
              {stats.totalIssuers}
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
              {locale === "zh" ? "覆盖发行方" : "Issuers Tracked"}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-base sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
              {stats.selfCustodyCount}
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
              {locale === "zh" ? "链上自托管卡" : "Self-Custody Cards"}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-base sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
              ${totalVolumeM}M+
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
              {t.hero.statVolume}
            </p>
          </div>
        </div>
      </section>

      <nav aria-label={locale === "zh" ? "更多选卡工具" : "Discover"} className="flex flex-wrap gap-2 pb-1">
        {[
          ["/radar","Card radar","卡片动态"],["/merchants","Merchant checker","商户兼容性"],
          ["/countries","Regions","地区选卡"],["/rankings","Rankings","排行榜"],["/trust","Data sources","数据说明"]
        ].map(([url, en, zh], index) => (
          <Link
            key={url}
            prefetch={false}
            href={localePath(locale, url)}
            className={`surface-card-interactive flex min-h-11 min-w-max grow items-center justify-center gap-1 whitespace-nowrap rounded-2xl px-2 text-xs font-semibold sm:basis-0 sm:gap-2 sm:text-sm ${
              locale === "zh" ? (index < 2 ? "basis-2/5" : "basis-1/4") : "basis-auto"
            }`}
          >
            {url === "/radar" && <span className="size-2 shrink-0 rounded-full bg-emerald-400" />}
            {locale === "zh" ? zh : en}
            <ArrowUpRight size={14} className="shrink-0" />
          </Link>
        ))}
      </nav>
      {/* Interactive Card Wall */}
      <section className="min-w-0">
        <CardWallClient
          seed={seed}
          locale={locale}
        />
      </section>

      {/* Practical Tools Launcher */}
      <ToolsGrid locale={locale} />

      {/* Featured Card News & Opening Guides */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {locale === "en"
              ? "Card News & Opening Guides"
              : "卡资讯与开卡攻略"}
          </h2>
          <Link
            href={`${localePath(locale, "/guides")}`}
            className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <span>{locale === "en" ? "All Guides" : "全部攻略"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {GUIDE_ARTICLES.slice(0, 3).map((article) => {
            const catLabel =
              GUIDE_CATEGORIES.find((c) => c.id === article.category)?.label[
                locale
              ] ?? article.category;
            return (
              <Link
                key={article.slug}
                prefetch={false}
                href={`${localePath(locale, `/guides/${article.slug}`)}`}
                className="group flex min-w-0 flex-col justify-between rounded-xl surface-card-interactive p-4 active:scale-[0.985]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 font-medium text-zinc-700 dark:text-zinc-300">
                      {catLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3 w-3" />
                      {article.readMinutes} {locale === "en" ? "min" : "分钟"}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                    {article.title[locale]}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                    {article.tldr[locale]}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-2.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  <time dateTime={article.updatedAt} className="tabular-nums">
                    {article.updatedAt}
                  </time>
                  <span className="inline-flex items-center gap-1 text-zinc-800 dark:text-zinc-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    {locale === "en" ? "Read" : "阅读"}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Comparisons */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {t.comparePage.popularPairs}
          </h2>
          <Link
            href={`${localePath(locale, "/compare")}`}
            className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <span>{locale === "en" ? "Custom Compare" : "自定义对比"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_COMPARE_PAIRS.map(([slugA, slugB]) => {
            const cardA = getCardBySlug(slugA);
            const cardB = getCardBySlug(slugB);
            if (!cardA || !cardB) return null;
            return (
              <Link
                key={`${slugA}-vs-${slugB}`}
                prefetch={false}
                href={`${localePath(locale, `/compare/${slugA}-vs-${slugB}`)}`}
                className="flex min-h-[42px] items-center justify-between rounded-xl surface-card-interactive px-3.5 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 active:scale-[0.985]"
              >
                <span className="truncate">
                  {cardA.name}{" "}
                  <span className="text-zinc-400 dark:text-zinc-500 font-normal mx-1">
                    vs
                  </span>{" "}
                  {cardB.name}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* AEO Quick Answers / FAQ */}
      <section className="rounded-2xl surface-card p-4 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {locale === "zh" ? "常见问题与数据口径" : "Methodology & Frequently Asked Questions"}
          </h2>
          <Link
            prefetch={false}
            href={localePath(locale, "/trust")}
            className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <span>{locale === "zh" ? "完整数据说明" : "Full methodology"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {homeFaqs.map((item) => (
            <div
              key={item.q}
              className="rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-900/50 p-3.5 space-y-1.5"
            >
              <h3 className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {item.q}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
