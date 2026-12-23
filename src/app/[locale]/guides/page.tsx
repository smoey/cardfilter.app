import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GUIDE_ARTICLES, GUIDE_CATEGORIES } from "@/data/guides";
import { isValidLocale, localePath } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { GuidesHubClient } from "@/components/GuidesHubClient";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildPageMetadata({
    locale,
    path: "/guides",
    title:
      locale === "zh"
        ? "卡资讯与开卡攻略 — KYC 教程、AI 订阅防拒付、隐形费率避坑"
        : "Crypto Card News & Opening Guides — KYC, AI Billing & Fee Audits",
    description:
      locale === "zh"
        ? "CardFilter 原创加密卡与 U 卡开卡攻略、行业动态与实测指南：护照与地址证明 KYC、ChatGPT/Claude 绑卡技巧、自托管卡对比与隐形点差拆解。"
        : "In-depth crypto card opening guides, policy news, ChatGPT/Claude billing playbooks, and hidden fee audits by the CardFilter research desk.",
  });
}

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const breadcrumb = buildBreadcrumbSchema([
    {
      name: locale === "zh" ? "首页" : "Home",
      url: `${localePath(locale, "/")}`,
    },
    {
      name: locale === "zh" ? "资讯攻略" : "Guides & News",
      url: `${localePath(locale, "/guides")}`,
    },
  ]);

  // Keep article bodies and the other translation out of the client payload.
  const articles = GUIDE_ARTICLES.map((article) => ({
    slug: article.slug,
    category: article.category,
    title: article.title[locale],
    headline: article.headline?.[locale] ?? article.title[locale],
    description: article.description[locale],
    summary: article.tldr[locale],
    minutes: article.readMinutes,
    updated: article.updatedAt,
    related: article.relatedCards.join(" "),
  }));
  const topics = GUIDE_CATEGORIES.map(({ id, label }) => ({
    id,
    name: label[locale],
  }));

  return (
    <div className="mx-auto min-w-0 max-w-6xl px-3.5 py-5 sm:px-6 sm:py-8">
      <JsonLd data={breadcrumb} />
      <GuidesHubClient articles={articles} topics={topics} locale={locale} />
    </div>
  );
}
