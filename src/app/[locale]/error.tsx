"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { localePath } from "@/lib/i18n";

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname() || "/";
  const locale = pathname.startsWith("/zh") ? "zh" : "en";
  const zh = locale === "zh";

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:py-24 text-center space-y-5">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <div className="space-y-2">
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
          {zh ? "页面渲染出现了一点问题" : "Something went wrong"}
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {zh
            ? "请点击重试刷新当前视图，或返回 CardFilter 首页继续浏览。"
            : "Try reloading this view, or head back to the CardFilter homepage."}
        </p>
      </div>
      <div className="flex items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-zinc-950 dark:bg-zinc-100 px-4 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{zh ? "重试" : "Try again"}</span>
        </button>
        <Link
          href={localePath(locale, "/")}
          className="inline-flex h-10 items-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          {zh ? "返回首页" : "Back Home"}
        </Link>
      </div>
    </div>
  );
}
