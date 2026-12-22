import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLocale } from "@/lib/i18n";
import { SITE_CONFIG } from "@/config/site";
import {
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebsiteSchema,
} from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GlassRuntime } from "@/components/GlassRuntime";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "zh" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const meta = buildPageMetadata({
    locale,
    path: "/",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline[locale]}`,
    description: SITE_CONFIG.description[locale],
  });
  return {
    ...meta,
    title: {
      default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline[locale]}`,
      template: `%s | ${SITE_CONFIG.brandName}`,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <div
      lang={locale === "zh" ? "zh-CN" : "en"}
      className="flex min-h-screen flex-col"
    >
      <JsonLd data={[buildOrganizationSchema(), buildWebsiteSchema(locale)]} />
      <GlassRuntime locale={locale} />
      <Navbar locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
