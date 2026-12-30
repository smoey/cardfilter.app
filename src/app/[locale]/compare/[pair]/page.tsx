import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import {
  POPULAR_COMPARE_PAIRS,
  getCardBySlug,
} from "@/data/cards";
import { isFieldUnverified, toCompareCardItem } from "@/lib/card-catalog";
import { isValidLocale, localePath } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildComparePairSummary,
  buildFaqSchema,
  buildItemListSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CompareClient } from "@/components/CompareClient";

// Never persist crawler-selected combinations in the full route cache.
export const dynamicParams = false;

export function generateStaticParams() {
  const params: { locale: string; pair: string }[] = [];
  for (const locale of ["en", "zh"]) {
    for (const [a, b] of POPULAR_COMPARE_PAIRS) {
      params.push({ locale, pair: `${a}-vs-${b}` });
    }
  }
  return params;
}

function parsePair(pair: string): [string, string] | null {
  const parts = pair.split("-vs-");
  if (parts.length !== 2) return null;
  return [parts[0], parts[1]];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; pair: string }>;
}): Promise<Metadata> {
  const { locale, pair } = await params;
  if (!isValidLocale(locale)) return {};
  const parsed = parsePair(pair);
  if (!parsed) return {};
  const cardA = getCardBySlug(parsed[0]);
  const cardB = getCardBySlug(parsed[1]);
  if (!cardA || !cardB) return {};

  const title =
    locale === "en"
      ? `${cardA.name} vs ${cardB.name} (2026): Fees, Cashback & AI Billing`
      : `${cardA.name} 对比 ${cardB.name}（2026）：费率、返现与 AI 订阅`;

  const description =
    locale === "en"
      ? `Side-by-side audit of ${cardA.name} vs ${cardB.name}: conversion spreads, FX fees, monthly cashback caps, custody model, and ChatGPT/Claude support.`
      : `深度对比 ${cardA.name} 与 ${cardB.name} 的真实兑换点差、非美换汇费、返现封顶、自托管安全及 ChatGPT/Claude 扣费资料。`;

  return buildPageMetadata({
    locale,
    path: `/compare/${pair}`,
    title,
    description,
    ogImage: `/api/og?type=compare&slug=${encodeURIComponent(pair)}`,
  });
}

export default async function ComparePairPage({
  params,
}: {
  params: Promise<{ locale: string; pair: string }>;
}) {
  const { locale, pair } = await params;
  if (!isValidLocale(locale)) notFound();

  const parsed = parsePair(pair);
  if (!parsed) notFound();

  const cardA = getCardBySlug(parsed[0]);
  const cardB = getCardBySlug(parsed[1]);
  if (!cardA || !cardB) notFound();

  const feeA = isFieldUnverified(cardA, "fx")
    ? locale === "zh"
      ? "待核验"
      : "TBD"
    : `${(cardA.fees.cryptoConversionPct + cardA.fees.fxNonUsdPct).toFixed(1)}%`;
  const feeB = isFieldUnverified(cardB, "fx")
    ? locale === "zh"
      ? "待核验"
      : "TBD"
    : `${(cardB.fees.cryptoConversionPct + cardB.fees.fxNonUsdPct).toFixed(1)}%`;
  const cbA = isFieldUnverified(cardA, "cashback")
    ? locale === "zh"
      ? "待核验"
      : "TBD"
    : `${cardA.rewards.baseCashbackPct}%`;
  const cbB = isFieldUnverified(cardB, "cashback")
    ? locale === "zh"
      ? "待核验"
      : "TBD"
    : `${cardB.rewards.baseCashbackPct}%`;

  const { verdict, faqs } = buildComparePairSummary(cardA, cardB, locale);
  const breadcrumb = buildBreadcrumbSchema([
    { name: locale === "zh" ? "首页" : "Home", url: localePath(locale, "/") },
    {
      name: locale === "zh" ? "对比工具" : "Compare",
      url: localePath(locale, "/compare"),
    },
    {
      name: `${cardA.name} vs ${cardB.name}`,
      url: localePath(locale, `/compare/${pair}`),
    },
  ]);
  const itemList = buildItemListSchema({
    name: `${cardA.name} vs ${cardB.name}`,
    url: localePath(locale, `/compare/${pair}`),
    items: [
      { name: cardA.name, url: localePath(locale, `/cards/${cardA.slug}`) },
      { name: cardB.name, url: localePath(locale, `/cards/${cardB.slug}`) },
    ],
  });
  const faqSchema = buildFaqSchema(faqs);

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={[breadcrumb, itemList, faqSchema]} />
      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-3">
        <div>
          <Link
            href={`${localePath(locale, "/compare")}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{locale === "en" ? "All Comparisons" : "返回对比工具"}</span>
          </Link>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
          {cardA.name}{" "}
          <span className="text-zinc-400 dark:text-zinc-500 font-normal">
            vs
          </span>{" "}
          {cardB.name}
        </h1>

        <p className="max-w-3xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {locale === "en"
            ? `${cardA.name} (${cbA} base cashback, ${feeA} combined conv+FX) versus ${cardB.name} (${cbB} base cashback, ${feeB} combined conv+FX). Compare real-world terms below.`
            : `${cardA.name}（基础返现 ${cbA}，综合兑换+换汇 ${feeA}）与 ${cardB.name}（基础返现 ${cbB}，综合兑换+换汇 ${feeB}）核心条款与资料对比。`}
        </p>

        <div className="aeo-tldr max-w-3xl rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
          <span className="font-bold text-emerald-700 dark:text-emerald-400 mr-1.5">
            {locale === "zh" ? "核心对比结论：" : "Quick Verdict:"}
          </span>
          {verdict}
        </div>
      </section>

      <CompareClient
        initialCards={[toCompareCardItem(cardA), toCompareCardItem(cardB)]}
        locale={locale}
      />

      <section className="rounded-2xl surface-card p-4 sm:p-6 space-y-3">
        <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
          {locale === "zh"
            ? `${cardA.name} vs ${cardB.name} 常见问题`
            : `${cardA.name} vs ${cardB.name} FAQ`}
        </h2>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {faqs.map((item) => (
            <div key={item.q} className="py-3 first:pt-0 last:pb-0">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                {item.q}
              </h3>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
