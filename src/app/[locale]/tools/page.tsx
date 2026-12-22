import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLocale, localePath } from "@/lib/i18n";
import { ToolsGrid } from "@/components/ToolsGrid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title:
      locale === "zh"
        ? "实用工具集 — 磨损计算、BIN 查询、地址证明与境外 SIM"
        : "Practical Tools — Friction Calc, BIN Lookup, POA Guide & eSIMs",
    description:
      locale === "zh"
        ? "10 款加密卡与跨境订阅高频实用工具：消费磨损计算、净返现测算、入金到账反推、年费回本、卡 BIN 查询、低门槛卡筛选、地址证明清单、境外手机卡与接码避坑指南。"
        : "10 practical utilities for crypto cards and global billing: spend friction, net cashback, deposit arrival, break-even, BIN lookup, low-KYC cards, proof of address, overseas eSIMs, and OTP safety.",
    alternates: {
      canonical: `${localePath(locale, "/tools")}`,
      languages: { en: "/tools", zh: "/zh/tools" },
    },
  };
}

export default async function ToolsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>
            {locale === "zh" ? "10 款开卡与用卡高频工具" : "10 Essential Card Utilities"}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
          {locale === "zh" ? "实用工具集" : "Practical Crypto Card Toolkit"}
        </h1>
        <p className="max-w-2xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {locale === "zh"
            ? "从算清真实损耗与返现回本，到卡段 BIN 识别、地址证明准备与境外收码卡挑选，全部在浏览器本地即时完成。"
            : "From true spend friction and break-even math to local BIN checks, proof-of-address checklists, and roaming SMS eSIM picks."}
        </p>
      </section>

      <ToolsGrid locale={locale} showHeader={false} showAllLink={false} />
    </div>
  );
}
