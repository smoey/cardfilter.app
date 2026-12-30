import { calculatorSeed } from "@/lib/catalog-server";
import dynamic from "next/dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { CRYPTO_CARDS } from "@/data/cards";
import { TOOLS_CATALOG, type ToolSlug } from "@/data/tools";
import { isValidLocale, localePath } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildPageMetadata, buildToolSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import type { BreakevenCardPreset } from "@/components/tools/BreakevenTool";
import type { LowKycCardItem } from "@/components/tools/NoKycCardsTool";

const CalculatorClient = dynamic(() =>
  import("@/components/CalculatorClient").then((m) => m.CalculatorClient)
);
const SpendFrictionTool = dynamic(() =>
  import("@/components/tools/SpendFrictionTool").then((m) => m.SpendFrictionTool)
);
const DepositCalcTool = dynamic(() =>
  import("@/components/tools/DepositCalcTool").then((m) => m.DepositCalcTool)
);
const BreakevenTool = dynamic(() =>
  import("@/components/tools/BreakevenTool").then((m) => m.BreakevenTool)
);
const BinLookupTool = dynamic(() =>
  import("@/components/tools/BinLookupTool").then((m) => m.BinLookupTool)
);
const NoKycCardsTool = dynamic(() =>
  import("@/components/tools/NoKycCardsTool").then((m) => m.NoKycCardsTool)
);
const PoaGuideTool = dynamic(() =>
  import("@/components/tools/PoaGuideTool").then((m) => m.PoaGuideTool)
);
const OverseasSimTool = dynamic(() =>
  import("@/components/tools/OverseasSimTool").then((m) => m.OverseasSimTool)
);
const SmsVerifyTool = dynamic(() =>
  import("@/components/tools/SmsVerifyTool").then((m) => m.SmsVerifyTool)
);

export const dynamicParams = false;

const VALID_TOOL_SLUGS = TOOLS_CATALOG.map((t) => t.slug).filter(
  (s): s is ToolSlug => Boolean(s)
);

export function generateStaticParams() {
  const params: { locale: string; tool: string }[] = [];
  for (const locale of ["en", "zh"]) {
    for (const tool of VALID_TOOL_SLUGS) {
      params.push({ locale, tool });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tool: string }>;
}): Promise<Metadata> {
  const { locale, tool } = await params;
  if (!isValidLocale(locale)) return {};
  const meta = TOOLS_CATALOG.find((t) => t.slug === tool);
  if (!meta) return {};
  return buildPageMetadata({
    locale,
    path: `/tools/${tool}`,
    title: meta.title[locale],
    description: meta.description[locale],
    ogImage: `/api/og?type=tool&slug=${encodeURIComponent(tool)}`,
  });
}

function getBreakevenPresets(): BreakevenCardPreset[] {
  return CRYPTO_CARDS.filter(
    (c) =>
      c.status === "active" &&
      !c.unverifiedFields?.some((field) => field !== "kyc") &&
      (c.fees.annualFeeUsd > 0 ||
        c.fees.monthlyFeeUsd > 0 ||
        c.fees.virtualIssuanceUsd > 0)
  )
    .slice(0, 8)
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      annualFeeUsd: c.fees.annualFeeUsd,
      monthlyFeeUsd: c.fees.monthlyFeeUsd,
      virtualIssuanceUsd: c.fees.virtualIssuanceUsd,
      baseCashbackPct: c.rewards.baseCashbackPct,
      cryptoConversionPct: c.fees.cryptoConversionPct,
      monthlyCapUsd: c.rewards.monthlyCapUsd,
    }));
}

function getLowKycCards(locale: "en" | "zh"): LowKycCardItem[] {
  return CRYPTO_CARDS.filter(
    (c) =>
      c.status === "active" &&
      (c.custody === "self-custody" ||
        c.eligibility.cnEligibility === "supported" ||
        c.eligibility.cnEligibility === "passport-only")
  ).map((c) => ({
    slug: c.slug,
    name: c.name,
    issuer: c.issuer,
    issuerId: c.issuerId,
    network: c.network,
    custody: c.custody,
    cnEligibility: c.eligibility.cnEligibility,
    cnKycNote: c.eligibility.cnKycNote[locale],
    baseCashbackPct: c.rewards.baseCashbackPct,
    fxNonUsdPct: c.fees.fxNonUsdPct,
    ...(c.pricingUrl ? { pricingUrl: c.pricingUrl } : {}),
    ...(c.termsUrl ? { termsUrl: c.termsUrl } : {}),
  }));
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ locale: string; tool: string }>;
}) {
  const { locale, tool } = await params;
  if (!isValidLocale(locale)) notFound();
  const meta = TOOLS_CATALOG.find((t) => t.slug === tool);
  if (!meta || !meta.slug) notFound();

  const toolSchema = buildToolSchema({
    name: meta.title[locale],
    description: meta.description[locale],
    url: `${localePath(locale, `/tools/${tool}`)}`,
    locale,
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: locale === "en" ? "Home" : "首页", url: `${localePath(locale, "/")}` },
    { name: locale === "en" ? "Tools" : "实用工具", url: `${localePath(locale, "/tools")}` },
    { name: meta.title[locale], url: `${localePath(locale, `/tools/${tool}`)}` },
  ]);

  let content: React.ReactNode;
  switch (meta.slug) {
    case "spend-friction":
      content = <SpendFrictionTool locale={locale} />;
      break;
    case "net-cashback":
      content = (
        <CalculatorClient seed={calculatorSeed(locale)} locale={locale} />
      );
      break;
    case "deposit-calc":
      content = <DepositCalcTool locale={locale} />;
      break;
    case "breakeven":
      content = <BreakevenTool presets={getBreakevenPresets()} locale={locale} />;
      break;
    case "bin-lookup":
      content = <BinLookupTool locale={locale} />;
      break;
    case "no-kyc":
      content = <NoKycCardsTool cards={getLowKycCards(locale)} locale={locale} />;
      break;
    case "poa-guide":
      content = <PoaGuideTool locale={locale} />;
      break;
    case "overseas-sim":
      content = <OverseasSimTool locale={locale} />;
      break;
    case "sms-verify":
      content = <SmsVerifyTool locale={locale} />;
      break;
  }

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
      <JsonLd data={[toolSchema, breadcrumbSchema]} />
      <section className="rounded-2xl lg-backdrop-hero p-4 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={`${localePath(locale, "/tools")}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{locale === "zh" ? "返回全部工具" : "All Tools"}</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
          {meta.title[locale]}
        </h1>
        <p className="max-w-3xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {meta.description[locale]}
        </p>
      </section>

      {content}
    </div>
  );
}
