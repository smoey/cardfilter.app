import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GUIDE_ARTICLES } from "@/data/guides";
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
    { name: locale === "zh" ? "首页" : "Home", url: `${localePath(locale, "/")}` },
    {
      name: locale === "zh" ? "资讯攻略" : "Guides & News",
      url: `${localePath(locale, "/guides")}`,
    },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={breadcrumb} />

      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>
            {locale === "zh"
              ? "开卡教程 · 行业快讯 · 费率拆解"
              : "Opening Playbooks · Market Radar · Fee Audits"}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
          {locale === "zh" ? "卡资讯与开卡攻略" : "Card News & Opening Guides"}
        </h1>
        <p className="max-w-3xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {locale === "zh"
            ? "告别碎片化踩坑：系统整理 2026 年主流加密卡与 U 卡开户门槛、KYC 地址证明、AI 订阅防拒付实战与最新发卡政策动态。"
            : "Structured playbooks covering 2026 crypto card onboarding, KYC & POA prep, zero-decline AI/SaaS billing setups, and issuer fee shifts."}
        </p>
      </section>

      <GuidesHubClient articles={GUIDE_ARTICLES} locale={locale} />
    </div>
  );
}
