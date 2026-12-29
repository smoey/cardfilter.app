"use client";

import { useState } from "react";
import Link from "next/link";
import { m } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  RotateCcw,
  Search,
} from "lucide-react";
import { TOOLS_CATALOG } from "@/data/tools";
import { calculateCardEconomics, type CardRates } from "@/lib/calculator";
import { localePath } from "@/lib/i18n";
import { SPRING_PILL } from "@/lib/motion";
import type { Locale } from "@/types/card";
import { NumberFlowGroup, RollingNumber } from "./RollingNumber";
import { ToolsGrid } from "./ToolsGrid";

type Choice = CardRates & { slug: string; name: string };

const groups = [
  { zh: "全部", en: "All", ids: [] },
  {
    zh: "费用与返现",
    en: "Costs & rewards",
    ids: ["spend-friction", "net-cashback", "deposit-calc", "breakeven"],
  },
  {
    zh: "选卡与申请",
    en: "Cards & applications",
    ids: ["bin-lookup", "compare", "no-kyc", "poa-guide"],
  },
  { zh: "手机与短信", en: "SIM & SMS", ids: ["overseas-sim", "sms-verify"] },
];
const scenarios = [
  { zh: "日常消费", en: "Everyday", usd: "500", fx: "200" },
  { zh: "AI 订阅", en: "AI plans", usd: "60", fx: "0" },
  { zh: "出境旅行", en: "Travel", usd: "100", fx: "1500" },
];
const USD_CENTS = {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
} as const;

function CardPicker({
  cards,
  selected,
  excluded,
  onChange,
  locale,
  label,
}: {
  cards: Choice[];
  selected: Choice;
  excluded: Choice;
  onChange: (card: Choice) => void;
  locale: Locale;
  label: string;
}) {
  const [query, setQuery] = useState("");
  const options = cards.filter(
    (c) =>
      c.slug !== excluded.slug &&
      c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const zh = locale === "zh";
  return (
    <details
      className="relative min-w-0"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
        }
      }}
      onToggle={(e) => {
        if (e.currentTarget.open)
          e.currentTarget.querySelector("input")?.focus();
        else setQuery("");
      }}
    >
      <summary className="flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-3 text-sm font-semibold dark:border-zinc-700 dark:bg-zinc-900">
        <span className="text-emerald-700 dark:text-emerald-400">{label}</span>
        <span className="truncate">{selected.name}</span>
        <ChevronDown size={15} className="ml-auto shrink-0" />
      </summary>
      <div className="absolute inset-x-0 top-full z-20 mt-1 rounded-xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
        <input
          type="search"
          aria-label={zh ? "搜索卡名" : "Find a card"}
          placeholder={zh ? "搜索卡名" : "Find a card"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg bg-zinc-100 p-2 text-sm dark:bg-zinc-800"
        />
        <div className="mt-1 max-h-52 overflow-auto overscroll-contain">
          {options.map((c) => (
            <button
              key={c.slug}
              className="block w-full rounded-lg p-2 text-left text-sm hover:bg-emerald-500/10 focus:bg-emerald-500/10"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                onChange(c);
                const details = e.currentTarget.closest("details")!;
                details.open = false;
                details.querySelector("summary")?.focus();
              }}
            >
              {c.name}
            </button>
          ))}
          {!options.length && (
            <p className="p-2 text-sm">
              {zh ? "未找到其他卡" : "No other matches"}
            </p>
          )}
        </div>
      </div>
    </details>
  );
}

function CostComparison({
  cards,
  locale,
}: {
  cards: Choice[];
  locale: Locale;
}) {
  const zh = locale === "zh";
  const first = cards.find((c) => c.slug === "etherfi-cash") ?? cards[0];
  const second =
    cards.find((c) => c.slug === "redotpay" && c !== first) ??
    cards.find((c) => c !== first)!;
  const [a, setA] = useState(first);
  const [b, setB] = useState(second);
  const [usd, setUsd] = useState(scenarios[0].usd);
  const [fx, setFx] = useState(scenarios[0].fx);
  const valid = [usd, fx].every(
    (v) => v !== "" && Number(v) >= 0 && Number(v) <= 1000000,
  );
  const results = [a, b].map((card) =>
    calculateCardEconomics(card, {
      monthlyUsdSpend: Number(usd),
      monthlyNonUsdSpend: Number(fx),
      needPhysical: false,
    }),
  );
  const diff =
    Math.round(results[0].netAnnualUsd * 100) -
    Math.round(results[1].netAnnualUsd * 100);
  const rows = [
    {
      label: zh ? "开卡及年、月费" : "Issuance & recurring",
      values: results.map((r) => r.issuanceCost + r.annualFixedFees),
    },
    {
      label: zh ? "兑换与换汇" : "Conversion & FX",
      values: results.map((r) => r.conversionCost + r.fxCost),
    },
    {
      label: zh ? "基础返现" : "Base cashback",
      values: results.map((r) => r.annualCashback),
    },
    {
      label: zh ? "净成本" : "Net cost",
      values: results.map((r) => -r.netAnnualUsd || 0),
    },
  ];
  return (
    <section className="grid min-w-0 gap-5 rounded-3xl lg-backdrop-hero p-4 sm:p-6 lg:grid-cols-[1fr_0.95fr] lg:gap-8">
      <div className="min-w-0 space-y-5 self-center">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-bold tracking-tight">
            {zh ? "两张卡，首年差多少？" : "Compare first-year costs"}
          </h2>
          <button
            className="inline-flex items-center gap-1 py-2 text-xs hover:text-emerald-600"
            onClick={() => {
              setA(first);
              setB(second);
              setUsd(scenarios[0].usd);
              setFx(scenarios[0].fx);
            }}
          >
            <RotateCcw size={14} />
            {zh ? "重置" : "Reset"}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {scenarios.map((s) => (
            <button
              key={s.en}
              aria-pressed={s.usd === usd && s.fx === fx}
              onClick={() => {
                setUsd(s.usd);
                setFx(s.fx);
              }}
              className="rounded-full bg-zinc-100 px-3 py-2 text-xs font-medium aria-pressed:bg-emerald-700 aria-pressed:text-white dark:bg-zinc-800 dark:aria-pressed:bg-emerald-700"
            >
              {s[locale]}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            {
              title: zh ? "每月美元消费" : "Monthly USD spend",
              value: usd,
              set: setUsd,
            },
            {
              title: zh ? "每月非美元折合" : "Non-USD in USD / mo",
              value: fx,
              set: setFx,
            },
          ].map((field) => (
            <label
              className="min-w-0 text-xs text-zinc-600 dark:text-zinc-300"
              key={field.title}
            >
              {field.title}
              <span className="mt-2 flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xl font-semibold focus-within:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-900">
                <span className="text-emerald-600">$</span>
                <input
                  type="number"
                  min="0"
                  max="1000000"
                  step="0.01"
                  inputMode="decimal"
                  value={field.value}
                  onChange={(e) => field.set(e.target.value)}
                  className="w-full min-w-0 text-zinc-950 outline-none dark:text-white"
                />
              </span>
            </label>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <CardPicker
            label="A"
            selected={a}
            excluded={b}
            cards={cards}
            onChange={setA}
            locale={locale}
          />
          <CardPicker
            label="B"
            selected={b}
            excluded={a}
            cards={cards}
            onChange={setB}
            locale={locale}
          />
        </div>
        <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          {zh
            ? "按虚拟卡、每月相同消费及基础返现月上限估算。假设所有消费符合返现条件，未计阶梯奖励、入金及提现费。负成本表示返现超过费用。"
            : "Virtual card, 12 identical months, all spend eligible. Base rewards capped monthly. Excludes bonus tiers, deposits and withdrawals. Negative cost means rewards exceed fees."}
        </p>
      </div>
      <NumberFlowGroup>
        <div className="flex min-w-0 flex-col justify-center rounded-2xl bg-[radial-gradient(ellipse_at_top_right,#146354,#082d28_65%)] p-5 text-white sm:p-6">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-emerald-100">
              {!valid
                ? zh
                  ? "每项请输入 0 至 1,000,000"
                  : "Enter 0 to 1,000,000 in each field"
                : diff === 0
                  ? zh
                    ? "两张卡首年净成本相同"
                    : "Equal first-year costs"
                  : (diff > 0 ? a.name : b.name) +
                    (zh ? " 首年预计少花" : " · estimated first-year savings")}
            </p>
            <p className="mt-2 break-words text-3xl font-bold tracking-tight text-emerald-300 tabular-nums sm:text-4xl">
              {valid ? (
                <RollingNumber
                  value={Math.abs(diff) / 100}
                  format={USD_CENTS}
                />
              ) : (
                "—"
              )}
            </p>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-right text-xs tabular-nums sm:text-sm">
              <thead>
                <tr className="text-emerald-100/80">
                  <th className="text-left font-normal">
                    {zh ? "首年明细" : "Year one"}
                  </th>
                  <th>A</th>
                  <th>B</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.label}
                    className="border-b border-white/10 last:border-0 last:font-bold"
                  >
                    <th scope="row" className="py-2 text-left font-normal">
                      {row.label}
                    </th>
                    {row.values.map((value, j) => (
                      <td key={j} className="pl-2">
                        {valid ? (
                          <RollingNumber value={value} format={USD_CENTS} />
                        ) : (
                          "—"
                        )}
                        {valid && i === 2 && results[j].hitCashbackCap && "*"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {valid && results.some((r) => r.hitCashbackCap) && (
            <p className="text-xs text-emerald-200">
              {zh ? "* 已按月返现上限计算" : "* Monthly reward cap applied"}
            </p>
          )}
          <Link
            href={localePath(locale, `/compare?cards=${a.slug},${b.slug}`)}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-300 p-3 text-sm font-semibold text-emerald-950 hover:bg-emerald-200 transition-colors"
          >
            {zh ? "对比两张卡的完整条款" : "Compare full card terms"}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </NumberFlowGroup>
    </section>
  );
}

export function ToolsHub({
  cards,
  locale,
}: {
  cards: Choice[];
  locale: Locale;
}) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(groups[0]);
  const zh = locale === "zh";
  const tools = TOOLS_CATALOG.filter(
    (t) =>
      (!group.ids.length || group.ids.includes(t.id)) &&
      [t.id, t.title.en, t.title.zh, t.description.en, t.description.zh]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-3.5 py-5 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">
          {zh ? "实用工具" : "Practical Tools"}
        </h1>
        <a
          className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          href="#directory"
        >
          {zh ? "直达工具目录" : "Browse all tools"} <ArrowDown size={16} />
        </a>
      </div>
      {cards.length >= 2 && <CostComparison cards={cards} locale={locale} />}
      <section id="directory" className="scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">
            {zh ? "工具目录" : "Tool directory"}{" "}
            <span
              aria-live="polite"
              className="text-sm font-medium text-zinc-500"
            >
              {tools.length} / {TOOLS_CATALOG.length}
            </span>
          </h2>
          <label className="flex w-full items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 focus-within:border-emerald-500 sm:w-72 dark:border-zinc-700 dark:bg-zinc-900">
            <Search size={16} />
            <input
              type="search"
              aria-label={zh ? "搜索工具" : "Search tools"}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                zh ? "搜索返现、BIN、eSIM…" : "Search cashback, BIN, eSIM…"
              }
              className="w-full text-sm outline-none"
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 border-b border-zinc-200 dark:border-zinc-800">
          {groups.map((g) => {
            const active = group === g;
            return (
              <button
                key={g.en}
                type="button"
                onClick={() => setGroup(g)}
                aria-pressed={active}
                className={`relative pb-2.5 text-sm transition-colors ${
                  active
                    ? "font-semibold text-emerald-700 dark:text-emerald-400"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                {g[locale]}
                {active && (
                  <m.span
                    layoutId="tools-group-underline"
                    transition={SPRING_PILL}
                    className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                  />
                )}
              </button>
            );
          })}
        </div>
        {tools.length ? (
          <ToolsGrid
            locale={locale}
            showHeader={false}
            showAllLink={false}
            tools={tools}
          />
        ) : (
          <button
            className="py-5 text-sm underline"
            onClick={() => {
              setGroup(groups[0]);
              setQuery("");
            }}
          >
            {zh ? "没有匹配的工具，清除筛选" : "No matches. Clear filters"}
          </button>
        )}
      </section>
    </div>
  );
}
