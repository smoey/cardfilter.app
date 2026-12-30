"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { listings, type Listing, type Section } from "@/lib/explore";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/card";
import { CatalogStatus, useCatalog } from "./CatalogLoader";
import { FavoriteButton } from "./FavoriteButton";

export function Explorer({
  url,
  initial,
  section,
  topic,
  locale,
}: {
  url: string;
  initial: Listing[];
  section: Section;
  topic: string;
  locale: Locale;
}) {
  const zh = locale === "zh";
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [limit, setLimit] = useState(20);
  const state = useCatalog(url);
  const rows = useMemo(
    () => (state.cards ? listings(state.cards, section, topic) : initial),
    [state.cards, section, topic, initial],
  );
  const labels = zh
    ? {
        all: "全部",
        verified: "记录支持",
        partial: "有条件",
        blocked: "不支持",
        untested: "待核验",
      }
    : {
        all: "All",
        verified: "Reported support",
        partial: "Conditional",
        blocked: "Unsupported",
        untested: "Unknown",
      };
  const selected = rows.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      r.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="space-y-4">
      <CatalogStatus locale={locale} state={state} />
      <div inert={!state.cards} className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl surface-card px-3">
          <Search size={16} />
          <input
            className="h-11 min-w-0 w-full bg-transparent text-sm"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(20);
            }}
            placeholder={zh ? "查找卡片" : "Find a card"}
            aria-label={zh ? "查找卡片" : "Find a card"}
          />
        </label>
        {section !== "rankings" && (
          <select
            className="h-11 rounded-xl surface-card px-3 text-sm"
            aria-label={zh ? "状态" : "Status"}
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setLimit(20);
            }}
          >
            {Object.entries(labels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}{" "}
                {state.cards
                  ? rows.filter((r) => key === "all" || r.status === key).length
                  : ""}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="divide-y divide-zinc-400/20 rounded-2xl surface-card px-4">
        {selected.slice(0, limit).map((row) => (
          <div key={row.slug} className="flex items-center gap-2 py-4 text-sm">
            {section === "rankings" && (
              <span className="w-8 shrink-0 text-xs text-zinc-500">
                #{rows.indexOf(row) + 1}
              </span>
            )}
            <Link
              className="min-w-0 flex-1 font-bold hover:underline"
              prefetch={false} href={localePath(locale, "/cards/" + row.slug)}
            >
              {row.name}
              <span className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">
                {row.network} ·{" "}
                {row.date || (zh ? "核验日期未知" : "Review date unknown")}
                {!!row.stake &&
                  " · " +
                    (zh ? "锁仓" : "Stake") +
                    " $" +
                    row.stake.toLocaleString("en-US")}
              </span>
              {row.fee !== undefined && (
                <span className="mt-1 block text-xs font-normal">
                  {zh ? "费用" : "Fees"} ${row.fee.toFixed(2)} ·{" "}
                  {zh ? "返现" : "Rewards"} ${row.reward?.toFixed(2)}
                </span>
              )}
            </Link>
            <span
              className={
                "max-w-[32%] text-right text-xs font-bold tabular-nums sm:text-sm " +
                (row.status === "verified" && (row.value ?? 0) >= 0
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "")
              }
            >
              {row.value === undefined
                ? labels[row.status]
                : row.value.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })}
            </span>
            <FavoriteButton locale={locale} slug={row.slug} name={row.name} />
          </div>
        ))}
        {!selected.length && (
          <p className="py-8 text-sm">
            {zh ? "无符合条件的记录" : "No matching records"}
          </p>
        )}
      </div>
      {selected.length > limit && (
        <button
          type="button"
          className="w-full rounded-xl surface-card py-3 font-semibold"
          onClick={() => setLimit((n) => n + 20)}
        >
          {zh ? "加载更多" : "Load more"} · {limit}/{selected.length}
        </button>
      )}
    </div>
  );
}
