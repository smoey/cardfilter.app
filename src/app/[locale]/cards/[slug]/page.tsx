import { PaymentFeedback } from "@/components/PaymentFeedback";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Flag,
  GitCompare,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { CRYPTO_CARDS, getCardBySlug } from "@/data/cards";
import { getAffiliateLink } from "@/config/affiliates";
import {
  buildCardFeedbackUrl,
  buildSubmitCardUrl,
  isFieldUnverified,
} from "@/lib/card-catalog";
import { isValidLocale, UI_COPY, localePath } from "@/lib/i18n";
import { comparePath } from "@/lib/compare-path";
import {
  buildBreadcrumbSchema,
  buildCardSchemas,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CardVisual } from "@/components/CardVisual";
import {
  CardStatusBadge,
  CnEligibilityBadge,
  MerchantStatusBadge,
} from "@/components/StatusPill";
import { FavoriteButton } from "@/components/FavoriteButton";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "zh"]) {
    for (const card of CRYPTO_CARDS) {
      params.push({ locale, slug: card.slug });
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
  const card = getCardBySlug(slug);
  if (!card) return {};

  const title =
    locale === "en"
      ? `${card.name} Review (2026): Fees, ${card.rewards.baseCashbackPct}%–${card.rewards.maxCashbackPct}% Cashback & AI Billing`
      : `${card.name} 深度评测（2026）：费率、${card.rewards.baseCashbackPct}%–${card.rewards.maxCashbackPct}% 返现与 CN 申请条件`;

  return buildPageMetadata({
    locale,
    path: `/cards/${slug}`,
    title,
    description: card.summary[locale],
    ogImage: `/api/og?type=card&slug=${encodeURIComponent(slug)}&locale=${locale}`,
  });
}

function pickRelevantPeers(card: (typeof CRYPTO_CARDS)[number]) {
  const cardCat = card.category ?? "crypto";
  const cardScenarios = new Set(card.scenarios);
  return CRYPTO_CARDS.filter(
    (c) => c.slug !== card.slug && c.status === "active"
  )
    .map((candidate) => {
      let score = 0;
      if ((candidate.category ?? "crypto") === cardCat) score += 5;
      if (candidate.custody === card.custody) score += 3;
      if (candidate.network === card.network) score += 1;
      if (candidate.eligibility.cnEligibility === card.eligibility.cnEligibility) score += 2;
      for (const s of candidate.scenarios) {
        if (cardScenarios.has(s)) score += 2;
      }
      if ((candidate.monthlyVolumeUsd ?? 0) >= 10_000_000) score += 2;
      if (candidate.issuerId && candidate.issuerId === card.issuerId) score -= 2;
      return { candidate, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.candidate.monthlyVolumeUsd ?? 0) - (a.candidate.monthlyVolumeUsd ?? 0)
    )
    .slice(0, 4)
    .map((entry) => entry.candidate);
}

export default async function CardDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const card = getCardBySlug(slug);
  if (!card) notFound();

  const t = UI_COPY[locale].detail;
  const cardT = UI_COPY[locale].card;
  const affiliate = getAffiliateLink(card.slug, card);
  const peers = pickRelevantPeers(card);
  const defaultComparePeer =
    peers[0]?.slug ?? (card.slug === "etherfi-cash" ? "redotpay" : "etherfi-cash");
  const replacements = (card.replacementSlugs ?? [])
    .map((s) => getCardBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const { productSchema, faqSchema, faqs } = buildCardSchemas(card, locale);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: locale === "en" ? "Home" : "首页", url: `${localePath(locale, "/")}` },
    { name: card.name, url: `${localePath(locale, `/cards/${card.slug}`)}` },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={[productSchema, faqSchema, breadcrumbSchema]} />

      {/* Discontinued Tombstone Banner with Active Replacements */}
      {card.status === "discontinued" && (
        <section className="rounded-2xl border border-rose-200/80 dark:border-rose-500/30 bg-rose-50/70 dark:bg-rose-500/10 p-4 sm:p-5 space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-rose-950 dark:text-rose-200">
                {locale === "zh"
                  ? `${card.name} 已停发或停止新用户申请`
                  : `${card.name} is discontinued or closed to new applicants`}
              </h2>
              <p className="text-xs text-rose-800/90 dark:text-rose-200/80 leading-relaxed">
                {locale === "zh"
                  ? "本页面保留作历史费率归档。建议优先选择下方当前活跃的替代卡片："
                  : "This page is preserved for historical fee reference. Consider these active, audited alternatives instead:"}
              </p>
            </div>
          </div>
          {replacements.length > 0 && (
            <div className="grid gap-2 sm:grid-cols-3 pt-1">
              {replacements.map((alt) => (
                <Link
                  key={alt.slug}
                  href={`${localePath(locale, `/cards/${alt.slug}`)}`}
                  className="flex items-center justify-between rounded-xl border border-rose-200/70 dark:border-rose-500/20 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:border-emerald-500 transition-colors"
                >
                  <span className="truncate">{alt.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Compact Hero */}
      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-5">
        <div>
          <Link
            href={`${localePath(locale, "/")}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.backToWall}</span>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-12 items-center">
          <div className="md:col-span-5">
            <CardVisual card={card} priority />
            <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium">
                {card.network} · {card.cardType.toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {card.verifiedAt ? (
                  <>
                    {cardT.verified}{" "}
                    <time dateTime={card.verifiedAt}>{card.verifiedAt}</time>
                  </>
                ) : locale === "zh" ? (
                  "日期待核验"
                ) : (
                  "Review date unknown"
                )}
              </span>
            </div>
          </div>

          <div className="md:col-span-7 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2">
              {card.status === "active" ? (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {locale === "zh" ? "活跃" : "Active"}
                </span>
              ) : (
                <CardStatusBadge status={card.status} locale={locale} />
              )}
              <CnEligibilityBadge
                status={card.eligibility.cnEligibility}
                locale={locale}
              />
              {card.minStakeUsd && (
                <span className="rounded-md bg-violet-500/10 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                  {locale === "zh"
                    ? `需锁仓 $${card.minStakeUsd.toLocaleString()}`
                    : `$${card.minStakeUsd.toLocaleString()} Stake Required`}
                </span>
              )}
              {affiliate.bonusLabel && (
                <span className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                  {affiliate.bonusLabel[locale]}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
              {card.name}
            </h1>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {card.summary[locale]}
            </p>

            {/* Unified CTA row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={affiliate.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-4 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-[background-color,transform] duration-150 active:scale-[0.97]"
              >
                <span>
                  {affiliate.isSearchFallback
                    ? locale === "zh"
                      ? "搜索官网入口"
                      : "Find Official Site"
                    : t.applyNow}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href={localePath(
                  locale,
                  comparePath([card.slug, defaultComparePeer])
                )}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-[background-color,transform] duration-150 active:scale-[0.97]"
              >
                <GitCompare className="h-3.5 w-3.5" />
                <span>{cardT.addCompare}</span>
              </Link>
              <FavoriteButton
                slug={card.slug}
                name={card.name}
                locale={locale}
                variant="pill"
              />
            </div>

            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {t.disclosure}
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3 rounded-xl surface-card p-4 text-xs">
        <Link className="font-semibold underline" href={localePath(locale,"/trust")}>{locale==="zh"?"数据说明":"Data methodology"}</Link>
        {card.pricingUrl && <a target="_blank" rel="noreferrer" className="underline" href={card.pricingUrl}>{locale==="zh"?"费率参考":"Pricing reference"} ↗</a>}
        {card.termsUrl && <a target="_blank" rel="noreferrer" className="underline" href={card.termsUrl}>{locale==="zh"?"条款参考":"Terms reference"} ↗</a>}
        {!card.pricingUrl && !card.termsUrl && <span>{locale==="zh"?"暂无直接条款来源":"No direct terms reference"}</span>}
        {(!card.verifiedAt || Date.now()-Date.parse(card.verifiedAt)>90*86400000) && <span className="text-amber-700 dark:text-amber-300">{locale==="zh"?"请重新核实最新条款":"Recheck current terms"}</span>}
      </div>
      {/* Fees & Rewards Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-6 space-y-3.5">
          <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
            {t.feeSchedule}
          </h2>
          <dl className="divide-y divide-zinc-100 dark:divide-zinc-800 text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-zinc-500 dark:text-zinc-400">
                {locale === "en" ? "Virtual Card Issue" : "虚拟卡开卡费"}
              </dt>
              <dd className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {isFieldUnverified(card, "issuance")
                  ? locale === "zh"
                    ? "待核验"
                    : "Pending"
                  : card.fees.virtualIssuanceUsd === 0
                    ? cardT.free
                    : `$${card.fees.virtualIssuanceUsd}`}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-zinc-500 dark:text-zinc-400">
                {locale === "en" ? "Physical Card Issue" : "实体卡开卡/邮寄费"}
              </dt>
              <dd className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {isFieldUnverified(card, "issuance")
                  ? locale === "zh"
                    ? "待核验"
                    : "Pending"
                  : card.fees.physicalIssuanceUsd === null
                    ? "—"
                    : card.fees.physicalIssuanceUsd === 0
                      ? cardT.free
                      : `$${card.fees.physicalIssuanceUsd}`}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-zinc-500 dark:text-zinc-400">
                {cardT.annualFee}
              </dt>
              <dd className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {isFieldUnverified(card, "annualFee")
                  ? locale === "zh"
                    ? "待核验"
                    : "Pending"
                  : card.fees.annualFeeUsd === 0
                    ? cardT.free
                    : `$${card.fees.annualFeeUsd}/yr`}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-zinc-500 dark:text-zinc-400">
                {locale === "en" ? "Crypto Conversion Fee" : "加密货币兑换费"}
              </dt>
              <dd className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {isFieldUnverified(card, "fx")
                  ? locale === "zh"
                    ? "待核验"
                    : "Pending"
                  : `${card.fees.cryptoConversionPct}%`}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-zinc-500 dark:text-zinc-400">
                {locale === "en" ? "USD / Non-USD FX Fee" : "美元 / 非美元换汇费"}
              </dt>
              <dd className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {isFieldUnverified(card, "fx")
                  ? locale === "zh"
                    ? "待核验"
                    : "Pending"
                  : `${card.fees.fxUsdPct}% / ${card.fees.fxNonUsdPct}%`}
              </dd>
            </div>
            <div className="pt-2.5">
              <dt className="text-xs text-zinc-500 dark:text-zinc-400">ATM</dt>
              <dd className="mt-1 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {card.fees.atmFeeNote[locale]}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-6 space-y-3.5">
          <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
            {t.rewardsSection}
          </h2>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {card.rewards.baseCashbackPct}%
            </span>
            <span className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              {locale === "en"
                ? `base (up to ${card.rewards.maxCashbackPct}% · paid in ${card.rewards.rewardToken})`
                : `基础档（最高 ${card.rewards.maxCashbackPct}% · 结算币种 ${card.rewards.rewardToken}）`}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {card.rewards.note[locale]}
          </p>

          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              {t.supportedAssets}
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {card.supportedAssets.map((asset) => (
                <span
                  key={asset}
                  className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200"
                >
                  {asset}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* AI / SaaS & Mobile Wallet Matrix */}
      <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-6 space-y-3.5">
        <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
          {t.aiMatrixTitle}
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "ChatGPT / OpenAI", status: card.aiSaasMatrix.chatgpt },
            { label: "Claude / Anthropic", status: card.aiSaasMatrix.claude },
            {
              label: "Cursor / GitHub",
              status: card.aiSaasMatrix.cursorGithub,
            },
            {
              label: "Cloudflare / Vercel",
              status: card.aiSaasMatrix.cloudflareVercel,
            },
            { label: "X Premium (Twitter)", status: card.aiSaasMatrix.xPremium },
            {
              label: locale === "en" ? "Alipay / WeChat Pay" : "微信 / 支付宝",
              status: card.wallets.alipayWechat,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900 px-3.5 py-2.5"
            >
              <span className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {item.label}
              </span>
              <MerchantStatusBadge status={item.status} locale={locale} />
            </div>
          ))}
        </div>
      </section>

      {/* KYC & Regional */}
      <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-6 space-y-2.5">
        <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
          {t.kycSection}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-zinc-950 dark:text-zinc-50">
            {locale === "en" ? "CN / Passport Status: " : "CN 身份说明："}
          </strong>
          {card.eligibility.cnKycNote[locale]}
        </p>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
          <strong className="text-zinc-950 dark:text-zinc-50">
            {locale === "en" ? "Supported Regions: " : "覆盖地区："}
          </strong>
          {card.eligibility.regionSummary[locale]} (
          {card.eligibility.regionsCount}+)
        </p>
      </section>

      {/* Pros & Gotchas */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-emerald-200/70 dark:border-emerald-500/25 bg-emerald-50/30 dark:bg-emerald-500/[0.06] p-4 sm:p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-emerald-950 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            {t.prosTitle}
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            {card.pros[locale].map((pro) => (
              <li key={pro} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-200/80 dark:border-amber-500/25 bg-amber-50/30 dark:bg-amber-500/[0.06] p-4 sm:p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-amber-950 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            {t.gotchasTitle}
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            {card.gotchas[locale].map((g) => (
              <li key={g} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* AEO Structured FAQ Section */}
      <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-6 space-y-3.5">
        <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
          {locale === "en"
            ? `Frequently Asked Questions about ${card.name}`
            : `${card.name} 常见问题（FAQ）`}
        </h2>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {faqs.map((item) => (
            <div key={item.q} className="py-3.5 first:pt-1 last:pb-1">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                {item.q}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <PaymentFeedback slug={card.slug} locale={locale}/>
      {/* Crowd-sourced Fee / KYC Correction & New Card Submission Strip */}
      <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
            {locale === "zh"
              ? "发现费率涨价、返现变更或 CN KYC 政策调整？"
              : "Spotted a fee hike, cap change, or KYC update?"}
          </h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            {locale === "zh"
              ? `提交变动信息，帮助维护数据准确性。`
              : `Submit a quick report to keep CardFilter accurate.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={buildCardFeedbackUrl(card, locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <Flag className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <span>{locale === "zh" ? "一键纠错" : "Report Update"}</span>
          </a>
          <a
            href={buildSubmitCardUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-3 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{locale === "zh" ? "提交新卡" : "Submit Card"}</span>
          </a>
        </div>
      </section>

      {/* Compare With Peers */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
          {t.compareWith}
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {peers.map((peer) => (
            <Link
              key={peer.slug}
              href={localePath(locale, comparePath([card.slug, peer.slug]))}
              className="flex min-h-[42px] items-center justify-between rounded-xl surface-card-interactive px-3.5 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 active:scale-[0.985]"
            >
              <span>
                {card.name}{" "}
                <span className="text-zinc-400 dark:text-zinc-500 font-normal mx-1">
                  vs
                </span>{" "}
                {peer.name}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
