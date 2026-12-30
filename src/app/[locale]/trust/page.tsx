import Link from "next/link";
import { notFound } from "next/navigation";
import { CRYPTO_CARDS as cards } from "@/data/cards";
import { getCatalogStats } from "@/lib/card-catalog";
import { isValidLocale, localePath } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildDatasetSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildPageMetadata({
    locale,
    path: "/trust",
    title: locale === "zh" ? "数据核验方法" : "Data & methodology",
    description:
      locale === "zh"
        ? "了解数据来源、覆盖范围、计算方法和利益披露。"
        : "Sources, coverage, calculation assumptions and affiliate disclosures.",
  });
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const t = (en: string, zh: string) => (locale === "zh" ? zh : en);
  const stats = getCatalogStats(cards);
  const latestCardDate = cards.reduce(
    (max, c) => (c.verifiedAt && c.verifiedAt > max ? c.verifiedAt : max),
    "2026-12-01"
  );
  const breadcrumb = buildBreadcrumbSchema([
    { name: t("Home", "首页"), url: localePath(locale, "/") },
    { name: t("Data & methodology", "数据核验方法"), url: localePath(locale, "/trust") },
  ]);
  const dataset = buildDatasetSchema(locale, {
    totalCards: stats.totalCards,
    activeCards: stats.activeCards,
    totalIssuers: stats.totalIssuers,
    lastUpdated: latestCardDate,
  });
  const sections = [
    [
      t("Issuer links", "发卡方资料"),
      t(
        "Pricing and terms links are references for the listed subject only. A link check does not confirm fees or merchant acceptance.",
        "详情页的费率和条款链接仅供核对相应事项。自动检查链接不代表确认费率或支付成功。",
      ),
    ],
    [
      t("Catalog records", "目录记录"),
      t(
        "Recorded support reflects a catalog entry. A review date belongs to the card record, not a live transaction. Issuer, BIN and location can affect outcomes.",
        "记录支持仅表示目录明确记载。核验日期属于卡片记录，不代表近期交易。结果可能因发卡方、卡段和地区而异。",
      ),
    ],
    [
      t("Community reports", "社区反馈"),
      t(
        "Payment reports are leads for manual review. We do not publish success rates from unverified reports. Send corrections from each card page.",
        "用户反馈需人工复核。未经证实的反馈不会直接计入成功率，可在每张卡片详情页提交纠错。",
      ),
    ],
    [
      t("Unknown or outdated", "未知和过期"),
      t(
        "Missing information stays unknown. Records older than 90 days deserve another check. Verify limits and eligibility before applying.",
        "未填的信息保留为未知，超过 90 天的记录建议重新核实。申请前请向发卡方确认资格及限制。",
      ),
    ],
    [
      t("Ranking & compensation", "排名与利益披露"),
      t(
        "Year-one estimates use base rewards, monthly caps and listed fees. They omit special tiers, price changes, interest and taxes. We may earn referral fees. Commission is never a ranking input.",
        "首年测算使用基础返现、月上限与已列费用，未计特殊等级、价格波动、利息和税费。部分链接可能产生佣金，佣金不参与计算和排名。",
      ),
    ],
  ];
  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-8">
      <JsonLd data={[breadcrumb, dataset]} />
      <h1 className="text-3xl font-bold tracking-tight">
        {t("Data & methodology", "数据核验方法")}
      </h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          [cards.length, t("Listed", "已收录")],
          [
            cards.filter((c) => c.status === "active").length,
            t("Active", "活跃"),
          ],
          [
            cards.filter((c) => c.verifiedAt).length,
            t("Review dated", "有核验日期"),
          ],
          [
            cards.filter((c) => c.pricingUrl || c.termsUrl).length,
            t("Direct references", "有直接资料链接"),
          ],
        ].map(([n, s]) => (
          <div className="rounded-2xl surface-card p-4" key={s}>
            <b className="block text-2xl">{n}</b>
            <span className="text-xs">{s}</span>
          </div>
        ))}
      </div>
      <div className="divide-y divide-zinc-400/20 rounded-2xl surface-card px-5">
        {sections.map(([title, body]) => (
          <section key={title} className="py-5">
            <h2 className="font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {body}
            </p>
          </section>
        ))}
      </div>
      <Link
        className="inline-block font-semibold text-emerald-700 dark:text-emerald-300"
        href={localePath(locale, "/match")}
      >
        {t("Find my card", "智能选卡")} →
      </Link>
    </div>
  );
}
