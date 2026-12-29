"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link, { useLinkStatus } from "next/link";
import { AnimatePresence, m } from "motion/react";
import styles from "./Navbar.module.css";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import type { Locale } from "@/types/card";
import { UI_COPY, localePath, stripLocale } from "@/lib/i18n";
import { SPRING_PILL, SPRING_POP } from "@/lib/motion";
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

function TabContent({
  Icon,
  label,
}: {
  Icon: typeof IconCardWall;
  label: string;
}) {
  const { pending } = useLinkStatus();
  return (
    <span className={styles.content} data-pending={pending || undefined}>
      <Icon />
      {label}
    </span>
  );
}

export function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const t = UI_COPY[locale].nav;
  const otherLocale: Locale = locale === "en" ? "zh" : "en";
  const { count: favCount, hydrated: favHydrated } = useFavorites();
  const basePath = stripLocale(pathname || "/");
  const isFavoritesPage = basePath.startsWith("/favorites");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSearch(window.location.search);
    }
  }, [pathname]);

  const switchedPath = `${localePath(otherLocale, basePath)}${search}`;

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

  const activeIndex = navItems.findIndex((item) => item.key === activeKey);

  // On mobile the visual viewport shrinks independently of the fixed layout.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.documentElement;
    const syncKeyboard = () => {
      const editing = document.activeElement?.matches(
        "input, textarea, [contenteditable=true]",
      );
      const open =
        editing && window.innerHeight - viewport.height * viewport.scale > 140;
      root.toggleAttribute("data-nav-keyboard", Boolean(open));
    };
    syncKeyboard();
    viewport.addEventListener("resize", syncKeyboard);
    document.addEventListener("focusin", syncKeyboard);
    document.addEventListener("focusout", syncKeyboard);
    return () => {
      viewport.removeEventListener("resize", syncKeyboard);
      document.removeEventListener("focusin", syncKeyboard);
      document.removeEventListener("focusout", syncKeyboard);
      root.removeAttribute("data-nav-keyboard");
    };
  }, []);

  return (
    <>
      <header
        className={`${styles.header} sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 lg-backdrop-nav`}
      >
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
                  className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 lg:px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="desktop-nav-pill"
                      transition={SPRING_PILL}
                      className="pointer-events-none absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <Icon
                    className={`relative z-10 hidden lg:block h-3.5 w-3.5 ${
                      isActive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "opacity-70"
                    }`}
                  />
                  <span className="relative z-10">{label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right utilities: Favorites + Theme + Locale */}
          <div className={`${styles.actions} flex items-center gap-1.5`}>
            <Link
              href={localePath(locale, "/favorites")}
              aria-current={isFavoritesPage ? "page" : undefined}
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
              <AnimatePresence initial={false}>
                {favHydrated && favCount > 0 && (
                  <m.span
                    key="fav-count"
                    initial={{ scale: 0.65, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.65, opacity: 0 }}
                    transition={SPRING_POP}
                    className={`${styles.count} inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-md bg-amber-500/15 px-1 text-[10px] font-bold text-amber-700 dark:text-amber-300 tabular-nums`}
                  >
                    {favCount}
                  </m.span>
                )}
              </AnimatePresence>
            </Link>
            <ThemeToggle locale={locale} />
            <Link
              href={switchedPath}
              aria-label={
                otherLocale === "zh" ? "切换到中文" : "Switch to English"
              }
              title={otherLocale === "zh" ? "切换到中文" : "Switch to English"}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-[transform,background-color] duration-150 active:scale-[0.96]"
            >
              <Globe className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{otherLocale === "zh" ? "中文" : "EN"}</span>
            </Link>
          </div>
        </div>
      </header>

      <nav
        aria-label={locale === "zh" ? "移动端底部导航" : "Mobile navigation"}
        className={styles.dock}
      >
        <div className={styles.shell}>
          <div
            className={styles.track}
            style={{ "--tab": activeIndex } as CSSProperties}
          >
            {navItems.map(({ key, href, mobileLabel, Icon }) => (
              <Link
                key={key}
                href={href}
                aria-current={
                  activeKey === key && !isFavoritesPage ? "page" : undefined
                }
                onNavigate={(event) => {
                  // A second tap returns to the top without resetting filters.
                  if (basePath === stripLocale(href)) {
                    event.preventDefault();
                    window.scrollTo({ top: 0 });
                  }
                }}
              >
                <TabContent Icon={Icon} label={mobileLabel} />
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
