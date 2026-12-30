import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import {
  GUIDE_ARTICLES,
  GUIDE_CATEGORIES,
  getGuideBySlug,
} from "@/data/guides";
import { getCardBySlug } from "@/data/cards";
import { isValidLocale, localePath } from "@/lib/i18n";
import {
  buildArticleSchemas,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "zh"]) {
    for (const article of GUIDE_ARTICLES) {
      params.push({ locale, slug: article.slug });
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
  const article = getGuideBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    locale,
    path: `/guides/${slug}`,
    title: article.title[locale],
    description: article.description[locale],
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    ogImage: `/api/og?type=guide&slug=${encodeURIComponent(slug)}&locale=${locale}`,
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const article = getGuideBySlug(slug);
  if (!article) notFound();

  const { articleSchema, faqSchema } = buildArticleSchemas(article, locale);
  const breadcrumb = buildBreadcrumbSchema([
    { name: locale === "zh" ? "首页" : "Home", url: `${localePath(locale, "/")}` },
    {
      name: locale === "zh" ? "资讯攻略" : "Guides & News",
      url: `${localePath(locale, "/guides")}`,
    },
    {
      name: article.title[locale],
      url: `${localePath(locale, `/guides/${article.slug}`)}`,
    },
  ]);

  const catLabel =
    GUIDE_CATEGORIES.find((c) => c.id === article.category)?.label[locale] ??
    article.category;
  const relatedCards = article.relatedCards
    .map((s) => getCardBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <article className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={[articleSchema, faqSchema, breadcrumb]} />

      {/* Header + AEO Direct Answer TL;DR Card */}
      <header className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <Link
            href={`${localePath(locale, "/guides")}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{locale === "zh" ? "返回资讯攻略" : "All Guides"}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span className="rounded-md bg-emerald-500/10 px-2.5 py-0.5 font-semibold text-emerald-700 dark:text-emerald-400">
              {catLabel}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Calendar className="h-3.5 w-3.5" />
              {locale === "zh" ? "更新于 " : "Updated "}
              <time dateTime={article.updatedAt}>{article.updatedAt}</time>
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5" />
              {article.readMinutes} {locale === "zh" ? "分钟阅读" : "min read"}
            </span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight max-w-4xl">
          {article.title[locale]}
        </h1>

        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-4xl">
          {article.description[locale]}
        </p>

        {/* AEO / GEO Direct Answer Summary Box */}
        <div className="aeo-tldr rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            {locale === "zh" ? "核心结论（TL;DR）" : "Key Answer (TL;DR)"}
          </p>
          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
            {article.tldr[locale]}
          </p>
        </div>
      </header>

      {/* Main Content Sections */}
      <div className="space-y-4">
        {article.sections.map((sec, idx) => (
          <section
            key={idx}
            className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-6 space-y-3.5"
          >
            <h2 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50">
              {sec.heading[locale]}
            </h2>
            {sec.paragraphs[locale].map((p, i) => (
              <p
                key={i}
                className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300"
              >
                {p}
              </p>
            ))}
            {sec.bullets && (
              <ul className="space-y-2 pt-1">
                {sec.bullets[locale].map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {sec.callout && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
                <Lightbulb className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                <p className="leading-relaxed">{sec.callout[locale]}</p>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Visible FAQ Section (mirrors FAQPage JSON-LD for AEO) */}
      <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-6 space-y-3.5">
        <h2 className="flex items-center gap-2 text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50">
          <HelpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          {locale === "zh" ? "常见问题（FAQ）" : "Frequently Asked Questions"}
        </h2>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {article.faqs.map((faq, i) => (
            <div key={i} className="py-3.5 first:pt-1 last:pb-0 space-y-1">
              <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {faq.q[locale]}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {faq.a[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Audited Cards (Internal Link Cluster) */}
      {relatedCards.length > 0 && (
        <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-6 space-y-3.5">
          <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
            {locale === "zh" ? "本文提及的卡片" : "Referenced Cards"}
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCards.map((card) => (
              <Link
                key={card.slug}
                href={`${localePath(locale, `/cards/${card.slug}`)}`}
                className="flex items-center justify-between rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:border-emerald-500 dark:hover:border-emerald-400 transition-colors"
              >
                <div className="min-w-0 truncate">
                  <span>{card.name}</span>
                  <span className="ml-2 font-mono text-xs font-normal text-emerald-700 dark:text-emerald-400">
                    {card.rewards.baseCashbackPct}% · FX {card.fees.fxNonUsdPct}%
                  </span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
