import { catalogs } from "@/lib/catalog-server";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLocale, localePath } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { FavoritesClient } from "@/components/FavoritesClient";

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
  return {
    ...buildPageMetadata({
      locale,
      path: "/favorites",
      title:
        locale === "zh"
          ? "我的卡包（免登录本地收藏）"
          : "My Wallet & Favorites (No Login Required)",
      description:
        locale === "zh"
          ? "免登录本地保存你关注的加密卡与 U 卡，支持一键横向对比与分享链接跨设备同步。"
          : "Bookmark crypto cards locally in your browser without logging in. Compare saved cards side-by-side or sync via share link.",
    }),
    robots: { index: false, follow: true },
  };
}

export default async function FavoritesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: locale === "en" ? "Home" : "首页", url: `${localePath(locale, "/")}` },
    {
      name: locale === "en" ? "Favorites" : "我的收藏",
      url: `${localePath(locale, "/favorites")}`,
    },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-5 sm:px-6 sm:py-7 space-y-5">
      <JsonLd data={breadcrumbSchema} />

      <div className="space-y-1">
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
          {locale === "zh" ? "我的卡包" : "My Wallet"}
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          {locale === "zh"
            ? "随时回看心仪的加密卡，一键对比费率或生成同步链接。"
            : "Review your bookmarked crypto cards, compare them side-by-side, or copy a sync link."}
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl surface-card p-6 text-xs text-zinc-500">
            {locale === "zh" ? "加载收藏夹..." : "Loading favorites..."}
          </div>
        }
      >
        <FavoritesClient
          url={catalogs[locale].url} parts={catalogs[locale].parts}
          locale={locale}
        />
      </Suspense>
    </div>
  );
}
