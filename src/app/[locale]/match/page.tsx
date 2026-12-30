import { notFound } from "next/navigation";
import { catalogs } from "@/lib/catalog-server";
import { isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { CardMatcher } from "@/components/CardMatcher";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildPageMetadata({
    locale,
    path: "/match",
    title: locale === "zh" ? "智能选卡助手" : "Find my card",
    description:
      locale === "zh"
        ? "按地区、用途和消费习惯筛选卡片，比较年费和预计净收益。"
        : "Shortlist cards by region, usage, cost and estimated annual rewards.",
  });
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  return <CardMatcher url={catalogs[locale].url} locale={locale} />;
}
