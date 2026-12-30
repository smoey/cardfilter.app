import { wallSeed } from "@/lib/catalog-server";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Lightbulb } from "lucide-react";
import { SCENARIOS, getScenarioBySlug } from "@/data/scenarios";
import { isValidLocale, localePath } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildItemListSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CardWallClient } from "@/components/CardWallClient";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "zh"]) {
    for (const s of SCENARIOS) {
      params.push({ locale, slug: s.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const scenario = getScenarioBySlug(slug);
  if (!scenario) return {};

  return buildPageMetadata({
    locale,
    path: `/scenarios/${slug}`,
    title: scenario.title[locale],
    description: scenario.description[locale],
    ogImage: `/api/og?type=scenario&slug=${encodeURIComponent(slug)}`,
  });
}

export default async function ScenarioPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const scenario = getScenarioBySlug(slug);
  if (!scenario) notFound();

  const seed = wallSeed(locale, scenario.slug);
  const breadcrumb = buildBreadcrumbSchema([
    { name: locale === "zh" ? "首页" : "Home", url: localePath(locale, "/") },
    {
      name: scenario.shortLabel[locale],
      url: localePath(locale, `/scenarios/${slug}`),
    },
  ]);
  const itemList = buildItemListSchema({
    name: scenario.title[locale],
    description: scenario.description[locale],
    url: localePath(locale, `/scenarios/${slug}`),
    items: seed.initial.slice(0, 10).map((c) => ({
      name: c.name,
      url: localePath(locale, `/cards/${c.slug}`),
    })),
  });

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={[breadcrumb, itemList]} />
      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-3.5">
        <div>
          <Link
            href={`${localePath(locale, "/")}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{locale === "en" ? "Back to Card Wall" : "返回全部卡墙"}</span>
          </Link>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight max-w-4xl">
          {scenario.title[locale]}
        </h1>

        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          {scenario.description[locale]}
        </p>

        <div className="aeo-tldr max-w-3xl rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
            <Lightbulb className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
            <p className="leading-relaxed">{scenario.editorialTip[locale]}</p>
          </div>
        </div>
      </section>

      <CardWallClient
        seed={seed}
        locale={locale}
        initialScenario={scenario.slug}
      />
    </div>
  );
}
