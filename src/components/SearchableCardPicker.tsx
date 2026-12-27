"use client";

import { useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import type { CardStatus, Locale } from "@/types/card";

export interface CardPickerOption {
  slug: string;
  name: string;
  issuer?: string;
  network?: string;
  status?: CardStatus;
}

interface SearchableCardPickerProps<T extends CardPickerOption> {
  options: T[];
  selectedSlug: string;
  selectedLabel: string;
  disabledSlugs?: string[];
  onSelect: (option: T) => void;
  locale: Locale;
  ariaLabel: string;
  prefix?: string;
  loading?: boolean;
  className?: string;
}

export function SearchableCardPicker<T extends CardPickerOption>({
  options,
  selectedSlug,
  selectedLabel,
  disabledSlugs = [],
  onSelect,
  locale,
  ariaLabel,
  prefix,
  loading = false,
  className = "",
}: SearchableCardPickerProps<T>) {
  const [query, setQuery] = useState("");
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const zh = locale === "zh";

  const disabledSet = useMemo(() => new Set(disabledSlugs), [disabledSlugs]);

  const sortedOptions = useMemo(() => {
    return [...options].sort((a, b) => {
      const aDisc = a.status === "discontinued" ? 1 : 0;
      const bDisc = b.status === "discontinued" ? 1 : 0;
      if (aDisc !== bDisc) return aDisc - bDisc;
      return a.name.localeCompare(b.name, "en");
    });
  }, [options]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedOptions.slice(0, 80);
    return sortedOptions
      .filter((opt) =>
        `${opt.name} ${opt.issuer ?? ""} ${opt.network ?? ""}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 80);
  }, [sortedOptions, query]);

  const close = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
      detailsRef.current.querySelector("summary")?.focus();
    }
  };

  return (
    <details
      ref={detailsRef}
      className={`relative min-w-0 ${className}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          e.currentTarget.open = false;
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          close();
        }
      }}
      onToggle={(e) => {
        if (e.currentTarget.open) {
          e.currentTarget.querySelector("input")?.focus();
        } else {
          setQuery("");
        }
      }}
    >
      <summary
        aria-label={ariaLabel}
        className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm font-semibold text-zinc-900 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 [&::-webkit-details-marker]:hidden"
      >
        {prefix && (
          <span className="shrink-0 text-xs font-bold text-emerald-700 dark:text-emerald-400">
            {prefix}
          </span>
        )}
        <span className="min-w-0 flex-1 truncate">{selectedLabel}</span>
        <ChevronDown size={15} className="shrink-0 text-zinc-400" />
      </summary>

      <div className="absolute left-0 right-0 top-full z-30 mt-1 min-w-[240px] rounded-xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
        <div className="relative">
          <Search
            size={14}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="search"
            aria-label={zh ? "搜索卡名或发卡方" : "Search card or issuer"}
            placeholder={
              zh
                ? `搜索 ${options.length} 张卡...`
                : `Search ${options.length} cards...`
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg bg-zinc-100 py-2 pl-8 pr-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 dark:bg-zinc-800 dark:text-zinc-100"
          />
        </div>

        <div className="mt-1.5 max-h-60 overflow-auto overscroll-contain space-y-0.5">
          {loading && options.length <= 4 ? (
            <p className="p-2 text-xs text-zinc-500">
              {zh ? "正在加载完整卡库..." : "Loading card catalog..."}
            </p>
          ) : filtered.length === 0 ? (
            <p className="p-2 text-xs text-zinc-500">
              {zh ? "未找到匹配的卡片" : "No matching cards"}
            </p>
          ) : (
            filtered.map((opt) => {
              const isCurrent = opt.slug === selectedSlug;
              const isDisabled = !isCurrent && disabledSet.has(opt.slug);
              return (
                <button
                  key={opt.slug}
                  type="button"
                  disabled={isDisabled}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onSelect(opt);
                    close();
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                    isCurrent
                      ? "bg-emerald-500/12 font-semibold text-emerald-700 dark:text-emerald-300"
                      : isDisabled
                        ? "cursor-not-allowed opacity-40"
                        : "text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  }`}
                >
                  <span className="min-w-0 truncate">
                    {opt.name}
                    {opt.status === "discontinued" && (
                      <span className="ml-1.5 text-[10px] text-rose-500">
                        {zh ? "已停发" : "Discontinued"}
                      </span>
                    )}
                  </span>
                  {isCurrent && <Check size={14} className="shrink-0" />}
                </button>
              );
            })
          )}
          {!query && sortedOptions.length > 80 && (
            <p className="px-2.5 py-1.5 text-[11px] text-zinc-400">
              {zh
                ? `输入关键词可筛选全部 ${sortedOptions.length} 张卡`
                : `Type to filter all ${sortedOptions.length} cards`}
            </p>
          )}
        </div>
      </div>
    </details>
  );
}
