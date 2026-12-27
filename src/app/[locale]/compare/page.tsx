import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { POPULAR_COMPARE_PAIRS, getCardBySlug } from "@/data/cards";
import { toCompareCardItem } from "@/lib/card-catalog";
import { isValidLocale, UI_COPY, localePath } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CompareFromQuery } from "@/components/CompareClient";

const DEFAULT_SLUGS = ["etherfi-cash", "redotpay", "kast-card"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const t = UI_COPY[locale].comparePage;
  return buildPageMetadata({
    locale,
    path: "/compare",
    title: t.title,
    description: t.subtitle,
  });
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const t = UI_COPY[locale].comparePage;
  const defaultCards = DEFAULT_SLUGS.map((slug) => getCardBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map(toCompareCardItem);
  const breadcrumb = buildBreadcrumbSchema([
    { name: locale === "zh" ? "首页" : "Home", url: localePath(locale, "/") },
    {
      name: locale === "zh" ? "对比工具" : "Compare",
      url: localePath(locale, "/compare"),
    },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={breadcrumb} />
      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>{locale === "zh" ? "多卡费率与条款横向对比" : "Side-by-Side Terms Audit"}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
          {t.title}
        </h1>
        <p className="max-w-3xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {t.subtitle}
        </p>
      </section>

      <Suspense fallback={<div className="min-h-96 animate-pulse rounded-2xl bg-zinc-500/10" aria-busy="true" />}>
        <CompareFromQuery defaultCards={defaultCards} locale={locale} />
      </Suspense>

      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          {t.popularPairs}
        </h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_COMPARE_PAIRS.map(([a, b]) => {
            const cardA = getCardBySlug(a);
            const cardB = getCardBySlug(b);
            if (!cardA || !cardB) return null;
            return (
              <Link
                key={`${a}-vs-${b}`}
                href={`${localePath(locale, `/compare/${a}-vs-${b}`)}`}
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
