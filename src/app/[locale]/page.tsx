import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Calculator, Clock, GitCompare } from "lucide-react";
import { CRYPTO_CARDS, POPULAR_COMPARE_PAIRS, getCardBySlug } from "@/data/cards";
import { GUIDE_ARTICLES, GUIDE_CATEGORIES } from "@/data/guides";
import { getCatalogStats, toCardWallItems } from "@/lib/card-catalog";
import { isValidLocale, UI_COPY, localePath } from "@/lib/i18n";
import { CardWallClient } from "@/components/CardWallClient";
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
  const totalVolumeM = Math.round(
    CRYPTO_CARDS.reduce((acc, c) => acc + (c.monthlyVolumeUsd ?? 0), 0) /
      1_000_000
  );

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      {/* Compact Editorial Hero — high signal, zero bloated rainbow box */}
      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
              {t.hero.title}{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href={`${localePath(locale, "/calculator")}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-3.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-[background-color,transform] duration-150 active:scale-[0.97]"
            >
              <Calculator className="h-3.5 w-3.5" />
              <span>{t.hero.ctaCalculator}</span>
            </Link>
            <Link
              href={`${localePath(locale, "/compare")}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-[background-color,transform] duration-150 active:scale-[0.97]"
            >
              <GitCompare className="h-3.5 w-3.5" />
              <span>{t.hero.ctaCompare}</span>
            </Link>
          </div>
        </div>

        {/* Inline compact KPI strip — scales automatically from 80 to 600+ cards */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-zinc-200/70 dark:border-zinc-800/80 pt-3.5">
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

      {/* Practical Tools Launcher */}
      <ToolsGrid locale={locale} />

      {/* Interactive Card Wall */}
      <section className="min-w-0">
        <CardWallClient
          cards={toCardWallItems(CRYPTO_CARDS, locale)}
          locale={locale}
        />
      </section>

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
                  <span className="tabular-nums">{article.updatedAt}</span>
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
    </div>
  );
}
