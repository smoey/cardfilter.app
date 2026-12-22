"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { localePath } from "@/lib/i18n";
import { ArrowRight, BookOpen, Clock, Search, X } from "lucide-react";
import type { Locale } from "@/types/card";
import {
  GUIDE_CATEGORIES,
  type GuideArticle,
  type GuideCategory,
} from "@/data/guides";

interface GuidesHubClientProps {
  articles: GuideArticle[];
  locale: Locale;
}

const CATEGORY_BADGE_MAP: Record<GuideCategory, string> = {
  "opening-guide":
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  "ai-billing":
    "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  "fee-audit":
    "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  "market-news":
    "bg-sky-500/10 text-sky-700 dark:text-sky-400",
};

export function GuidesHubClient({ articles, locale }: GuidesHubClientProps) {
  const [category, setCategory] = useState<GuideCategory | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (category !== "all" && article.category !== category) return false;
      if (q) {
        const text = `${article.title[locale]} ${article.description[locale]} ${article.tldr[locale]}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [articles, category, query, locale]);

  const categoryLabel = (cat: GuideCategory) =>
    GUIDE_CATEGORIES.find((c) => c.id === cat)?.label[locale] ?? cat;

  return (
    <div className="space-y-4">
      {/* Compact Filter Toolbar */}
      <div className="rounded-2xl surface-card p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={locale === "zh" ? "文章分类" : "Article categories"}
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
        >
          {GUIDE_CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c.id as GuideCategory | "all")}
                className={`shrink-0 h-8 rounded-lg px-3 text-xs font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
                  active
                    ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "bg-zinc-100/80 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                }`}
              >
                {c.label[locale]}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === "zh"
                ? "搜索开卡、KYC、ChatGPT..."
                : "Search KYC, ChatGPT, FX..."
            }
            className="h-9 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-8 text-xs text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-zinc-400 dark:focus:border-zinc-600 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={locale === "zh" ? "清空" : "Clear"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            href={`${localePath(locale, `/guides/${article.slug}`)}`}
            className="group flex min-w-0 flex-col rounded-2xl surface-card-interactive p-4 active:scale-[0.985]"
          >
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span
                className={`rounded-md px-2 py-0.5 font-semibold ${CATEGORY_BADGE_MAP[article.category]}`}
              >
                {categoryLabel(article.category)}
              </span>
              <span className="inline-flex items-center gap-1 text-zinc-400 dark:text-zinc-500 tabular-nums">
                <Clock className="h-3 w-3" />
                {article.readMinutes} {locale === "zh" ? "分钟" : "min"}
              </span>
            </div>

            <h2 className="mt-3 text-[15px] font-bold text-zinc-950 dark:text-zinc-50 leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {article.title[locale]}
            </h2>

            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
              {article.description[locale]}
            </p>

            <div className="mt-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 p-3 text-[11px] leading-relaxed text-zinc-700 dark:text-zinc-300 ring-1 ring-zinc-900/[0.05] dark:ring-white/[0.06]">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                TL;DR:{" "}
              </span>
              <span className="line-clamp-2">{article.tldr[locale]}</span>
            </div>

            <div className="mt-auto pt-3.5 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
              <span className="tabular-nums">{article.updatedAt}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                {locale === "zh" ? "阅读全文" : "Read Guide"}
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl surface-card p-8 text-center text-xs text-zinc-500 dark:text-zinc-400">
          <BookOpen className="mx-auto h-5 w-5 mb-2 opacity-60" />
          {locale === "zh" ? "暂无匹配的文章" : "No matching guides found."}
        </div>
      )}
    </div>
  );
}
