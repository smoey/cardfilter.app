"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import type { Locale } from "@/types/card";
import { SPRING_POP } from "@/lib/motion";
import { IconThemeMoon, IconThemeSun } from "@/components/icons/CardFilterIcons";

export function ThemeToggle({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isDark =
      document.documentElement.classList.contains("dark") ||
      document.documentElement.getAttribute("data-theme") === "dark";
    setTheme(isDark ? "dark" : "light");
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    const root = document.documentElement;
    if (next === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
    try {
      localStorage.setItem("cardatlas-theme", next);
    } catch {
      // Ignore storage failures in private mode
    }
    window.dispatchEvent(new Event("resize"));
  };

  const isDark = mounted && theme === "dark";
  const label = isDark
    ? locale === "zh"
      ? "切换浅色模式"
      : "Switch to light mode"
    : locale === "zh"
      ? "切换暗色模式"
      : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-[transform,background-color,color] duration-150 active:scale-[0.95]"
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <m.span
              key="sun"
              initial={{ opacity: 0, scale: 0.55, rotate: -45, filter: "blur(3px)" }}
              animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.55, rotate: 45, filter: "blur(3px)" }}
              transition={SPRING_POP}
              className="inline-flex h-4 w-4 items-center justify-center"
            >
              <IconThemeSun className="h-4 w-4" />
            </m.span>
          ) : (
            <m.span
              key="moon"
              initial={{ opacity: 0, scale: 0.55, rotate: 45, filter: "blur(3px)" }}
              animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.55, rotate: -45, filter: "blur(3px)" }}
              transition={SPRING_POP}
              className="inline-flex h-4 w-4 items-center justify-center"
            >
              <IconThemeMoon className="h-4 w-4" />
            </m.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
