"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Calculator, GitCompare, Search } from "lucide-react";
import { localePath } from "@/lib/i18n";

export default function LocaleNotFound() {
  const pathname = usePathname() || "/";
  const locale = pathname.startsWith("/zh") ? "zh" : "en";
  const zh = locale === "zh";

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24 text-center space-y-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1 text-xs font-mono font-semibold text-zinc-600 dark:text-zinc-400">
        404 · {zh ? "页面未找到" : "Page Not Found"}
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
          {zh ? "找不到你访问的卡片或页面" : "We couldn’t find that card or page"}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {zh
            ? "该链接可能已失效、拼写有误，或卡片已迁移至新地址。你可以返回卡墙检索全部 630+ 卡片。"
            : "The link may be outdated or mistyped. Head back to the Card Wall to browse all 630+ audited cards."}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
        <Link
          href={localePath(locale, "/")}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-zinc-950 dark:bg-zinc-100 px-4 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{zh ? "返回卡墙首页" : "Back to Card Wall"}</span>
        </Link>
        <Link
          href={localePath(locale, "/calculator")}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <Calculator className="h-3.5 w-3.5" />
          <span>{zh ? "损耗计算器" : "Net Cost Calculator"}</span>
        </Link>
        <Link
          href={localePath(locale, "/compare")}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <GitCompare className="h-3.5 w-3.5" />
          <span>{zh ? "多卡对比" : "Compare Cards"}</span>
        </Link>
        <Link
          href={localePath(locale, "/guides")}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <Search className="h-3.5 w-3.5" />
          <span>{zh ? "开卡攻略" : "Opening Guides"}</span>
        </Link>
      </div>
    </div>
  );
}
