"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { CardWallItem } from "@/lib/card-catalog";
import type { Locale } from "@/types/card";
import { localePath } from "@/lib/i18n";

const key = "cardfilter-wallet-v1";
type Item = {
  group?: "saved" | "owned" | "watch";
  renewal?: string;
  earned?: number;
  month?: string;
  seen?: string;
};
type Wallet = Record<string, Item>;
function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
function fingerprint(c: CardWallItem) {
  return JSON.stringify([
    c.status,
    c.fees,
    c.rewards,
    c.minStakeUsd,
    c.eligibility.cnEligibility,
  ]);
}

export function useWallet(cards: CardWallItem[]) {
  const [items, setItems] = useState<Wallet>({});
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const read = () => {
      try {
        const data = JSON.parse(localStorage.getItem(key) || "{}");
        if (!data || typeof data !== "object" || Array.isArray(data))
          throw new Error();
        setItems(data);
        setReady(true);
      } catch {
        setFailed(true);
      }
    };
    read();
    const onStorage = (event: StorageEvent) => {
      if (event.key === key) read();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const save = (next: Wallet) => {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setItems(next);
      setFailed(false);
      return true;
    } catch {
      setFailed(true);
      return false;
    }
  };
  useEffect(() => {
    if (!ready || failed || !cards.length) return;
    const next = { ...items };
    for (const card of cards) {
      if (!next[card.slug]?.seen)
        next[card.slug] = { ...next[card.slug], seen: fingerprint(card) };
    }
    if (cards.some((card) => !items[card.slug]?.seen)) save(next);
  }, [ready, failed, cards, items]);
  const update = (slug: string, patch: Item) =>
    save({ ...items, [slug]: { ...items[slug], ...patch } });
  const owned = cards.filter((c) => items[c.slug]?.group === "owned");
  const fees = owned.reduce(
    (sum, c) => sum + c.fees.annualFeeUsd + 12 * c.fees.monthlyFeeUsd,
    0,
  );
  return {
    items,
    ready,
    failed,
    update,
    reset: () => save({}),
    merge: (data: Wallet) => save({ ...items, ...data }),
    owned,
    fees,
  };
}

export function WalletEntry({
  wallet,
  card,
  locale,
}: {
  wallet: ReturnType<typeof useWallet>;
  card: CardWallItem;
  locale: Locale;
}) {
  const zh = locale === "zh";
  const t = (en: string, cn: string) => (zh ? cn : en);
  const item = wallet.items[card.slug] || {};
  const update = (patch: Item) => wallet.update(card.slug, patch);
  const group = item.group || "saved";
  const current = fingerprint(card);
  const month = today().slice(0, 7);
  const earned = item.month === month ? (item.earned ?? 0) : 0;
  const days = item.renewal
    ? (Date.parse(item.renewal) - Date.parse(today())) / 86400000
    : null;
  function calendar() {
    if (!item.renewal) return;
    const day = item.renewal.replaceAll("-", "");
    const end = new Date(Date.parse(item.renewal) + 86400000)
      .toISOString()
      .slice(0, 10)
      .replaceAll("-", "");
    const stamp =
      new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const event = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//CardFilter//Renewal//EN",
      "BEGIN:VEVENT",
      "UID:" + card.slug + "-" + day + "@cardfilter.app",
      "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + day,
      "DTEND;VALUE=DATE:" + end,
      "SUMMARY:CardFilter - " + card.name.replace(/[;,\\\r\n]/g, " "),
      "BEGIN:VALARM",
      "TRIGGER:-P7D",
      "ACTION:DISPLAY",
      "DESCRIPTION:Card renewal in 7 days",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([event], { type: "text/calendar" }));
    a.download = card.slug + ".ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  if (!wallet.ready) return null;
  return (
    <div className="mt-3 space-y-2 text-xs">
      {item.seen && item.seen !== current && (
        <div className="rounded-xl bg-amber-400/15 p-3">
          <Link href={localePath(locale, "/radar")}>
            {t(
              "Card terms changed. Review updates",
              "卡片资料有变化，查看动态",
            )}{" "}
            ↗
          </Link>
          <button
            type="button"
            className="ml-2 underline"
            onClick={() => update({ seen: current })}
          >
            {t("Dismiss", "已读")}
          </button>
        </div>
      )}
      <div className="flex gap-1 rounded-xl bg-zinc-500/10 p-1">
        {(["saved", "owned", "watch"] as const).map((g, i) => (
          <button
            key={g}
            type="button"
            aria-pressed={g === group}
            onClick={() => update({ group: g })}
            className="min-h-9 flex-1 rounded-lg aria-pressed:bg-emerald-300 aria-pressed:text-black"
          >
            {
              (zh
                ? ["感兴趣", "已持有", "观察中"]
                : ["Saved", "Owned", "Watching"])[i]
            }
          </button>
        ))}
      </div>
      {group === "owned" && (
        <div className="space-y-2 rounded-xl border border-zinc-400/25 p-3">
          <label className="flex flex-wrap items-center justify-between gap-1">
            {t("Next renewal", "下次续费")}
            <input
              type="date"
              className="max-w-full bg-transparent p-2"
              value={item.renewal || ""}
              onChange={(e) => update({ renewal: e.target.value })}
            />
          </label>
          {days !== null && (
            <div className="flex justify-between gap-1">
              <span className={days <= 7 ? "text-amber-600" : ""}>
                {days < 0
                  ? t("Date passed", "日期已过")
                  : days + t(" days left", " 天后到期")}
              </span>
              <button type="button" className="underline" onClick={calendar}>
                {t("Save calendar event", "导出日历提醒")}
              </button>
            </div>
          )}
          <label className="flex items-center justify-between gap-1">
            {t("Rewards this month ($)", "本月已返现 ($)")}
            <input
              type="number"
              min={0}
              step="0.01"
              className="w-24 rounded-lg bg-zinc-500/10 p-2"
              value={earned || ""}
              placeholder="0"
              onChange={(e) =>
                update({ month, earned: Math.max(0, Number(e.target.value)) })
              }
            />
          </label>
          {card.rewards.monthlyCapUsd !== null && (
            <p>
              {t("Cap remaining", "本月剩余额度")} $
              {Math.max(0, card.rewards.monthlyCapUsd - earned).toFixed(2)}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
