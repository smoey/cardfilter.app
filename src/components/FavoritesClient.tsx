"use client";

import { WalletBackup } from "./WalletBackup";
import { WalletEntry, useWallet } from "./Wallet";
import { track } from "@/lib/events";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  GitCompare,
  Share2,
  Trash2,
} from "lucide-react";
import type { Locale } from "@/types/card";
import { useCatalog, CatalogStatus } from "./CatalogLoader";
import { UI_COPY, localePath } from "@/lib/i18n";
import { comparePath } from "@/lib/compare-path";
import { getAffiliateLink } from "@/config/affiliates";
import { useFavorites } from "@/hooks/useFavorites";
import { CardVisual } from "./CardVisual";
import { CnEligibilityBadge } from "./StatusPill";
import { FavoriteButton } from "./FavoriteButton";
import { toast } from "@/components/liquid-glass/glass-toast";

interface FavoritesClientProps {
  url: string;
  parts: string[];
  locale: Locale;
}

export function FavoritesClient({ url, parts, locale }: FavoritesClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = UI_COPY[locale];
  const {
    favorites,
    hydrated: localReady,
    addManyFavorites,
    clearFavorites,
  } = useFavorites();
  const [copied, setCopied] = useState(false);

  const shared = useMemo(() => {
    const values = searchParams.get("saved")?.split(",") ?? [];
    return [...new Set(values.map((s) => s.trim()).filter(Boolean))];
  }, [searchParams]);
  const slugs = localReady ? [...favorites, ...shared] : [];
  const catalog = useCatalog(url, { parts, slugs });
  const hydrated = localReady && (!slugs.length || !!catalog.cards);
  const bySlug = useMemo(
    () => new Map(catalog.cards?.map((c) => [c.slug, c])),
    [catalog.cards],
  );
  const sharedSlugs = shared.filter((s) => bySlug.has(s));
  const savedCards = useMemo(
    () =>
      favorites.map((slug) => bySlug.get(slug)).filter((c) => c !== undefined),
    [favorites, bySlug],
  );

  const wallet = useWallet(savedCards);
  const handleCompareSaved = () => {
    track("compare_created");
    const slugs = savedCards.slice(0, 4).map((c) => c.slug);
    router.push(localePath(locale, comparePath(slugs)));
  };

  const handleShareList = async () => {
    if (savedCards.length === 0) return;
    const url = `${window.location.origin}${localePath(
      locale,
      `/favorites?saved=${savedCards.map((c) => c.slug).join(",")}`,
    )}`;
    try {
      await navigator.clipboard.writeText(url);
      track("report_shared");
      setCopied(true);
      toast.success(
        locale === "zh"
          ? "已复制收藏夹分享链接，可在其他设备打开导入"
          : "Share link copied — open on any device to import",
      );
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(url);
    }
  };

  const handleImportShared = () => {
    if (sharedSlugs.length === 0) return;
    addManyFavorites(sharedSlugs);
    toast.success(
      locale === "zh"
        ? `已导入 ${sharedSlugs.length} 张共享收藏卡片`
        : `Imported ${sharedSlugs.length} shared cards`,
    );
    router.replace(`${localePath(locale, "/favorites")}`);
  };

  return (
    <div className="space-y-5 min-w-0">
      <CatalogStatus locale={locale} state={catalog} />
      {hydrated && sharedSlugs.length > 0 && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/8 p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-200">
            {locale === "zh"
              ? `检测到分享链接中的 ${sharedSlugs.length} 张卡片，是否一键导入到你的本地收藏夹？`
              : `This share link contains ${sharedSlugs.length} cards. Import them to your local favorites?`}
          </p>
          <button
            type="button"
            onClick={handleImportShared}
            className="h-8 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
          >
            {locale === "zh" ? "一键导入" : "Import All"}
          </button>
        </div>
      )}

      {/* Action toolbar */}
      <div className="rounded-2xl surface-card p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
            {catalog.failed
              ? locale === "zh"
                ? "请重试加载"
                : "Please retry loading"
              : hydrated
                ? locale === "zh"
                  ? `已收藏 ${savedCards.length} 张卡片`
                  : `${savedCards.length} saved card${savedCards.length === 1 ? "" : "s"}`
                : locale === "zh"
                  ? "正在读取本地收藏..."
                  : "Loading local favorites..."}
          </p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            {locale === "zh"
              ? "收藏记录保存在本机，可用分享链接在其他设备导入卡片列表。"
              : "Saved locally. Use a share link to import your card list on another device."}
          </p>
        </div>

        {hydrated && savedCards.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {savedCards.length >= 2 && (
              <button
                type="button"
                onClick={handleCompareSaved}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-3 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-[background-color,transform] duration-150 active:scale-[0.97]"
              >
                <GitCompare className="h-3.5 w-3.5" />
                <span>
                  {locale === "zh"
                    ? `对比前 ${Math.min(savedCards.length, 4)} 张`
                    : `Compare (${Math.min(savedCards.length, 4)})`}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={handleShareList}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Share2 className="h-3.5 w-3.5" />
              )}
              <span>
                {copied
                  ? locale === "zh"
                    ? "已复制"
                    : "Copied"
                  : locale === "zh"
                    ? "分享/同步链接"
                    : "Share / Sync"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (
                  !confirm(
                    locale === "zh"
                      ? "清空本机收藏和卡包记录？"
                      : "Clear all local favorites and wallet entries?",
                  )
                )
                  return;
                wallet.reset();
                clearFavorites();
                toast.info(
                  locale === "zh" ? "已清空收藏夹" : "Cleared all favorites",
                );
              }}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 text-xs font-medium text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-500/30 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{locale === "zh" ? "清空" : "Clear"}</span>
            </button>
          </div>
        )}
      </div>

      <WalletBackup
        locale={locale}
        wallet={wallet}
        slugs={favorites}
        restore={addManyFavorites}
      />
      {wallet.failed && (
        <p role="alert">
          {locale === "zh" ? "卡包存储不可用" : "Wallet storage unavailable"}
        </p>
      )}
      {hydrated && savedCards.length > 0 && (
        <div className="rounded-2xl bg-emerald-500/10 p-4 text-sm">
          <strong>
            {locale === "zh" ? "已持有" : "Owned"} · {wallet.owned.length}　
            {locale === "zh" ? "预计年固定费用" : "Estimated yearly fixed fees"}{" "}
            ${wallet.fees.toFixed(2)}
          </strong>
          <p className="mt-1 text-xs">
            {locale === "zh"
              ? "卡包记录只保存在本机。分享链接仅包含收藏卡名标识。日历提醒需要导入日历。"
              : "Wallet details stay on this device. Links share saved card IDs only. Import calendar files to enable reminders."}
          </p>
        </div>
      )}
      {hydrated && savedCards.length > 0 && (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {savedCards.map((card) => {
            const affiliate = getAffiliateLink(card.slug, card);
            const combinedFx =
              card.fees.cryptoConversionPct + card.fees.fxNonUsdPct;

            return (
              <article
                key={card.slug}
                className="group flex min-w-0 flex-col rounded-2xl p-3.5 sm:p-4 surface-card-interactive"
              >
                <Link
                  href={`${localePath(locale, `/cards/${card.slug}`)}`}
                  className="block w-full min-w-0 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-0.5 active:scale-[0.985]"
                >
                  <CardVisual card={card} />
                </Link>

                <div className="mt-3 flex items-center justify-between gap-2 min-w-0">
                  <div className="min-w-0 truncate">
                    <CnEligibilityBadge
                      status={card.eligibility.cnEligibility}
                      locale={locale}
                    />
                  </div>
                  <FavoriteButton
                    slug={card.slug}
                    name={card.name}
                    locale={locale}
                    variant="icon"
                  />
                </div>

                <div className="mt-2 min-w-0">
                  <Link
                    href={`${localePath(locale, `/cards/${card.slug}`)}`}
                    className="block truncate text-[15px] font-bold text-zinc-950 dark:text-zinc-50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {card.name}
                  </Link>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {card.summaryText}
                  </p>
                </div>

                <WalletEntry wallet={wallet} card={card} locale={locale} />
                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 p-2.5 ring-1 ring-zinc-900/[0.05] dark:ring-white/[0.06]">
                  <div>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                      {t.card.baseCashback}
                    </p>
                    <p className="mt-0.5 text-[13px] font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {card.rewards.baseCashbackPct}%
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                      {t.card.fxConv}
                    </p>
                    <p className="mt-0.5 text-[13px] font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                      {combinedFx.toFixed(1)}%
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-3 flex items-center gap-1.5">
                  <Link
                    href={`${localePath(locale, `/cards/${card.slug}`)}`}
                    className="inline-flex h-8 flex-1 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    {t.card.details}
                  </Link>
                  <a
                    href={affiliate.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-3 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                  >
                    <span>
                      {affiliate.isSearchFallback
                        ? locale === "zh"
                          ? "搜索官网"
                          : "Find Official"
                        : t.card.apply}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {hydrated && savedCards.length === 0 && (
        <div className="rounded-2xl surface-card p-8 sm:p-10 text-center space-y-3">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
            <Bookmark className="h-5 w-5" />
          </div>
          <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
            {locale === "zh" ? "收藏夹还是空的" : "No saved cards yet"}
          </h2>
          <p className="mx-auto max-w-md text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            {locale === "zh"
              ? "在卡墙或详情页点击卡片右上角的书签图标，即可免登录收藏心仪的加密卡，方便随时回看与横向对比。"
              : "Tap the bookmark icon on any card in the Card Wall or detail page to save it locally without creating an account."}
          </p>
          <div className="pt-2">
            <Link
              href={`${localePath(locale, "/")}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-4 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>
                {locale === "zh" ? "去卡墙挑选卡片" : "Browse Card Wall"}
              </span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
