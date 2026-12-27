import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLocale, localePath } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { CRYPTO_CARDS } from "@/data/cards";
import { JsonLd } from "@/components/JsonLd";
import { ToolsHub } from "@/components/ToolsHub";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildPageMetadata({
    locale,
    path: "/tools",
    title:
      locale === "zh"
        ? "实用工具集 — 磨损计算、BIN 查询、地址证明与境外 SIM"
        : "Practical Tools — Friction Calc, BIN Lookup, POA Guide & eSIMs",
    description:
      locale === "zh"
        ? "10 款加密卡与跨境订阅高频实用工具：消费磨损计算、净返现测算、入金到账反推、年费回本、卡 BIN 查询、低门槛卡筛选、地址证明清单、境外手机卡与接码避坑指南。"
        : "10 practical utilities for crypto cards and global billing: spend friction, net cashback, deposit arrival, break-even, BIN lookup, low-KYC cards, proof of address, overseas eSIMs, and OTP safety.",
  });
}

export default async function ToolsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const breadcrumb = buildBreadcrumbSchema([
    { name: locale === "zh" ? "首页" : "Home", url: localePath(locale, "/") },
    {
      name: locale === "zh" ? "实用工具" : "Practical Tools",
      url: localePath(locale, "/tools"),
    },
  ]);

  const cards = CRYPTO_CARDS.filter(
    (card) =>
      card.status === "active" &&
      !card.unverifiedFields?.some((field) => field !== "kyc"),
  )
    .map(({ slug, name, fees: { atmFeeNote: _atm, ...fees }, rewards }) => ({
      slug,
      name,
      fees,
      rewards: {
        baseCashbackPct: rewards.baseCashbackPct,
        monthlyCapUsd: rewards.monthlyCapUsd,
      },
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));

  return (
    <>
      <JsonLd data={breadcrumb} />
      <ToolsHub locale={locale} cards={cards} />
    </>
  );
}
