import { notFound } from "next/navigation";
import type { Metadata, Viewport } from "next";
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
import { MotionProvider } from "@/components/MotionProvider";
import "../globals.css";

export const dynamicParams = false;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('cardatlas-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = saved === 'light' || saved === 'dark' ? saved : (prefersDark ? 'dark' : 'light');
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  } catch (e) {}
})();
`;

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
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    ...meta,
    title: {
      default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline[locale]}`,
      template: `%s | ${SITE_CONFIG.brandName}`,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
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
    <html lang={locale === "zh" ? "zh-CN" : "en"} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <MotionProvider>
          <div className="flex min-h-screen flex-col">
            <JsonLd
              data={[buildOrganizationSchema(), buildWebsiteSchema(locale)]}
            />
            <GlassRuntime locale={locale} />
            <Navbar locale={locale} />
            <main className="flex-1">{children}</main>
            <Footer locale={locale} />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
