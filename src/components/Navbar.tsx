"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import type { Locale } from "@/types/card";
import { UI_COPY, localePath, stripLocale } from "@/lib/i18n";
import { useFavorites } from "@/hooks/useFavorites";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BrandLogo } from "@/components/BrandLogo";
import {
  IconBookmark,
  IconCalculator,
  IconCardWall,
  IconCompare,
  IconGuides,
  IconTools,
} from "@/components/icons/CardFilterIcons";

interface NavbarProps {
  locale: Locale;
}

type NavKey = "explore" | "calculator" | "compare" | "tools" | "guides";

export function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname();
  const t = UI_COPY[locale].nav;
  const otherLocale: Locale = locale === "en" ? "zh" : "en";
  const { count: favCount, hydrated: favHydrated } = useFavorites();
  const basePath = stripLocale(pathname || "/");
  const isFavoritesPage = basePath.startsWith("/favorites");
  const switchedPath = localePath(otherLocale, basePath);

  const activeKey: NavKey = basePath.startsWith("/guides")
    ? "guides"
    : basePath.startsWith("/tools")
      ? "tools"
      : basePath.startsWith("/calculator")
        ? "calculator"
        : basePath.startsWith("/compare")
          ? "compare"
          : "explore";

  const navItems: {
    key: NavKey;
    href: string;
    label: string;
    mobileLabel: string;
    Icon: typeof IconCardWall;
  }[] = [
    {
      key: "explore",
      href: localePath(locale, "/"),
      label: t.explore,
      mobileLabel: locale === "zh" ? "发现" : "Explore",
      Icon: IconCardWall,
    },
    {
      key: "tools",
      href: localePath(locale, "/tools"),
      label: t.tools,
      mobileLabel: locale === "zh" ? "工具" : "Tools",
      Icon: IconTools,
    },
    {
      key: "guides",
      href: localePath(locale, "/guides"),
      label: t.guides,
      mobileLabel: locale === "zh" ? "攻略" : "Guides",
      Icon: IconGuides,
    },
    {
      key: "calculator",
      href: localePath(locale, "/calculator"),
      label: t.calculator,
      mobileLabel: locale === "zh" ? "实算" : "Calc",
      Icon: IconCalculator,
    },
    {
      key: "compare",
      href: localePath(locale, "/compare"),
      label: t.compare,
      mobileLabel: locale === "zh" ? "对比" : "Compare",
      Icon: IconCompare,
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 lg-backdrop-nav">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-3.5 sm:px-6">
          <Link
            href={localePath(locale, "/")}
            className="transition-transform duration-150 active:scale-[0.97]"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Clean single-row desktop segmented nav */}
          <nav
            aria-label={locale === "zh" ? "主导航" : "Primary navigation"}
            className="hidden md:flex items-center gap-0.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/70 p-0.5"
          >
            {navItems.map(({ key, href, label, Icon }) => {
              const isActive = activeKey === key && !isFavoritesPage;
              return (
                <Link
                  key={key}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 lg:px-3 py-1.5 text-xs font-medium transition-[background-color,color] duration-150 ${
                    isActive
                      ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                  }`}
                >
                  <Icon
                    className={`hidden lg:block h-3.5 w-3.5 ${
                      isActive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "opacity-70"
                    }`}
                  />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right utilities: Favorites + Theme + Locale */}
          <div className="flex items-center gap-1.5">
            <Link
              href={localePath(locale, "/favorites")}
              aria-label={locale === "zh" ? "我的收藏夹" : "Saved cards"}
              title={
                locale === "zh"
                  ? "我的收藏夹（免登录）"
                  : "Saved cards (no login)"
              }
              className={`relative inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-[transform,background-color,border-color,color] duration-150 active:scale-[0.96] ${
                isFavoritesPage
                  ? "border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                  : "border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              <IconBookmark
                filled={favHydrated && favCount > 0}
                className={`h-3.5 w-3.5 ${
                  favHydrated && favCount > 0
                    ? "text-amber-500"
                    : "text-zinc-500 dark:text-zinc-400"
                }`}
              />
              <span className="hidden lg:inline">
                {locale === "zh" ? "收藏" : "Saved"}
              </span>
              {favHydrated && favCount > 0 && (
                <span className="inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-md bg-amber-500/15 px-1 text-[10px] font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                  {favCount}
                </span>
              )}
            </Link>
            <ThemeToggle locale={locale} />
            <Link
              href={switchedPath}
              title={otherLocale === "zh" ? "切换到中文" : "Switch to English"}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-[transform,background-color] duration-150 active:scale-[0.96]"
            >
              <Globe className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{otherLocale === "zh" ? "中文" : "EN"}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Slim native-feeling Mobile Bottom Tab Bar */}
      <nav
        aria-label={locale === "zh" ? "移动端底部导航" : "Mobile navigation"}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 mobile-bottom-bar px-1.5 pt-1"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-0.5">
          {navItems.map(({ key, href, mobileLabel, Icon }) => {
            const isActive = activeKey === key && !isFavoritesPage;
            return (
              <Link
                key={key}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-[10px] font-semibold transition-[transform,color] duration-150 active:scale-[0.95] ${
                  isActive
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-500 dark:text-zinc-500"
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] ${
                    isActive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-current"
                  }`}
                />
                <span className="leading-none">{mobileLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
