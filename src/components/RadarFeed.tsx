"use client";
import { useState } from "react";
import Link from "next/link";
import { useFavorites } from "@/hooks/useFavorites";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/card";
import type { radar } from "@/lib/radar";

export function RadarFeed({
  entries,
  locale,
}: {
  entries: ReturnType<typeof radar>;
  locale: Locale;
}) {
  const zh = locale === "zh";
  const [tab, setTab] = useState(0);
  const { favorites } = useFavorites();
  const filtered = entries.filter(
    (e) =>
      tab === 0 ||
      (tab === 1
        ? favorites.includes(e.slug)
        : tab === 2
          ? ["stake", "status", "cn"].includes(e.field)
          : tab === 3
            ? e.field === "network"
            : !["stake", "status", "cn", "network"].includes(e.field)),
  );
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {(zh
          ? ["全部", "已收藏", "门槛与状态", "卡组织", "费用与返现"]
          : ["All", "Saved", "Access", "Network", "Fees & rewards"]
        ).map((s, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={tab === i}
            onClick={() => setTab(i)}
            className="rounded-full border border-zinc-500/25 px-4 py-2 text-sm aria-pressed:bg-emerald-300 aria-pressed:text-zinc-950"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="divide-y divide-zinc-400/20 rounded-2xl px-4 surface-card">
        {!filtered.length && (
          <p className="py-8 text-center text-sm">
            {zh ? "暂无符合条件的目录变动" : "No matching catalog changes"}
          </p>
        )}
        {filtered.map((e, i) => (
          <Link
            key={i}
            prefetch={false}
            href={localePath(locale, "/cards/" + e.slug)}
            className="grid gap-2 py-4 text-sm sm:grid-cols-[1fr_auto]"
          >
            <div>
              <strong>{e.name}</strong>
              <p className="mt-1 text-xs text-zinc-500">
                {e.date} · {e.label}
              </p>
            </div>
            <div className="self-center tabular-nums">
              {e.from} →{" "}
              <b className="text-emerald-700 dark:text-emerald-300">{e.to}</b>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
