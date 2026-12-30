import { calculatorSeed } from "@/lib/catalog-server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLocale, UI_COPY, localePath } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildToolSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CalculatorClient } from "@/components/CalculatorClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const t = UI_COPY[locale].calculator;
  return buildPageMetadata({
    locale,
    path: "/calculator",
    title: t.title,
    description: t.subtitle,
  });
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const t = UI_COPY[locale].calculator;
  const breadcrumb = buildBreadcrumbSchema([
    { name: locale === "zh" ? "首页" : "Home", url: localePath(locale, "/") },
    {
      name: locale === "zh" ? "损耗计算" : "Net Cost Calculator",
      url: localePath(locale, "/calculator"),
    },
  ]);
  const appSchema = buildToolSchema({
    name: t.title,
    description: t.subtitle,
    url: localePath(locale, "/calculator"),
    locale,
  });

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={[breadcrumb, appSchema]} />
      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>{locale === "zh" ? "真实磨损与净收益测算" : "True Friction & Net Yield"}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
          {t.title}
        </h1>
        <p className="max-w-3xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {t.subtitle}
        </p>
      </section>

      <CalculatorClient seed={calculatorSeed(locale)} locale={locale} />
    </div>
  );
}
