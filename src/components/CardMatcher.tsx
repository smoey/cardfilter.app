"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Globe2,
  Landmark,
  Plane,
  Shield,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  defaultProfile,
  encodeProfile,
  goals,
  matchCards,
  readProfile,
  regions,
  type Profile,
} from "@/lib/match";
import type { Locale } from "@/types/card";
import { localePath } from "@/lib/i18n";
import { comparePath } from "@/lib/compare-path";
import { track } from "@/lib/events";
import { CatalogStatus, useCatalog } from "./CatalogLoader";
import { CalculatorCard, CardPreview } from "./CalculatorCard";
import { CardVisual, type CardVisualData } from "./CardVisual";
import { FavoriteButton } from "./FavoriteButton";
import { ReportImage } from "./ReportImage";

const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-300 px-5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-200 active:scale-[.98] disabled:opacity-40";
const secondary =
  "inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold hover:bg-zinc-500/10";
const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export function CardMatcher({ locale, url }: { locale: Locale; url: string }) {
  const zh = locale === "zh";
  const t = (en: string, cn: string) => (zh ? cn : en);
  const catalog = useCatalog(url);
  const [p, setP] = useState<Profile>(defaultProfile);
  const [preview, setPreview] = useState<CardVisualData | null>(null);
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const update = (patch: Partial<Profile>) =>
    setP((old) => ({ ...old, ...patch }));
  const titles = [
    t("Where do you live?", "你常住在哪里？"),
    t("What matters most?", "你最看重什么？"),
    t("Any must-haves?", "有哪些必备条件？"),
    t("What do you spend each month?", "每月消费多少？"),
    t("Your shortlist", "你的选卡报告"),
  ];
  const labels = [
    t("Residence", "居住地"),
    t("Priority", "用途"),
    t("Requirements", "条件"),
    t("Spending", "消费"),
  ];
  const regionNames = [
    t("All regions", "不限地区"),
    t("Mainland China", "中国大陆"),
    t("United States", "美国"),
    t("European Union", "欧盟"),
    t("Asia Pacific", "亚太地区"),
  ];
  const goalNames = [
    t("Highest net rewards", "优先年度净收益"),
    t("Lowest total fees", "优先降低费用"),
    t("ChatGPT & Claude", "AI 订阅"),
    t("Self-custody", "自托管"),
  ];
  const goalNotes = [
    t("Rewards minus fees", "扣除开卡、持有和消费费用"),
    t("Before any rewards", "不依赖返现，按总费用排序"),
    t("Both recorded as supported", "仅看两项均记录支持的卡"),
    t("Keep control of assets", "只看自托管产品"),
  ];
  const change = (next: number) => {
    if (location.hash) history.replaceState(null, "", location.pathname);
    setCopied("");
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  };
  useEffect(() => {
    const restore = () => {
      const profile = readProfile(location.hash);
      if (profile) {
        setP(profile);
        setStep(4);
      }
    };
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);
  const ranked =
    step === 4 && catalog.cards ? matchCards(catalog.cards, p) : [];
  const top = ranked.slice(0, 3);
  const fees = p.goal === "travel";
  const metric = t(
    fees ? "Year-one fees" : "Year-one net",
    fees ? "首年费用" : "首年净收益",
  );
  const chip = (active: boolean) =>
    "flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition " +
    (active
      ? "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
      : "border-zinc-400/25 hover:border-emerald-500/60");
  const share = async () => {
    const link =
      location.origin + location.pathname + "#plan=" + encodeProfile(p);
    try {
      await navigator.clipboard.writeText(link);
      setCopied("ok");
      track("report_shared");
    } catch {
      setCopied(link);
    }
  };
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      {preview && (
        <CardPreview
          card={preview}
          locale={locale}
          onClose={() => setPreview(null)}
        />
      )}
      <section className="overflow-hidden rounded-[28px] surface-card">
        <div className="bg-gradient-to-br from-[#103b34] via-[#102923] to-[#11181d] p-6 text-white sm:p-9">
          <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-emerald-200">
            <span className="flex items-center gap-2">
              <Sparkles size={17} /> {t("Card finder", "智能选卡助手")}
            </span>
            <span>
              {step < 4
                ? "0" + (step + 1) + " / 04"
                : t("12 months", "12 个月")}
            </span>
          </div>
          <h1
            ref={heading}
            tabIndex={-1}
            className="my-5 text-3xl font-bold tracking-tight outline-none sm:text-4xl"
          >
            {titles[step]}
          </h1>
          <div className="grid grid-cols-4 gap-2">
            {labels.map((label, i) => (
              <button
                type="button"
                key={label}
                disabled={i > step}
                aria-current={step === i ? "step" : undefined}
                className={
                  "border-t-2 pt-2 text-left text-[11px] sm:text-sm " +
                  (i <= step
                    ? "border-emerald-300 text-emerald-100"
                    : "border-white/20 text-white/60")
                }
                onClick={() => change(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-6 p-5 sm:p-9">
          <CatalogStatus state={catalog} locale={locale} />
          {step === 0 && (
            <>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {t(
                  "Choose your residence, not nationality. Regional coverage does not guarantee approval.",
                  "按常住地筛选。地区覆盖不代表个人申请一定获批。",
                )}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {regions.map((region, i) => (
                  <button
                    key={region}
                    type="button"
                    aria-pressed={region === p.region}
                    className={chip(region === p.region)}
                    onClick={() => update({ region })}
                  >
                    <Globe2 size={18} />
                    {regionNames[i]}
                    {region === p.region && (
                      <Check size={17} className="ml-auto" />
                    )}
                  </button>
                ))}
              </div>
              {p.region === "cn" && (
                <label className="flex items-center gap-3 text-sm">
                  <input
                    className="size-5 accent-emerald-500"
                    type="checkbox"
                    checked={p.passport}
                    onChange={(e) => update({ passport: e.target.checked })}
                  />
                  {t(
                    "Include conditional options requiring a passport or eligible overseas proof",
                    "也考虑需护照或合资格海外居住证明的候选卡",
                  )}
                </label>
              )}
            </>
          )}
          {step === 1 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {goals.map((goal, i) => {
                const Icon = [Wallet, Plane, Landmark, Shield][i];
                return (
                  <button
                    key={goal}
                    className={chip(goal === p.goal)}
                    type="button"
                    aria-pressed={p.goal === goal}
                    onClick={() => update({ goal })}
                  >
                    <Icon size={23} />
                    <span>
                      {goalNames[i]}
                      <small className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">
                        {goalNotes[i]}
                      </small>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
          {step === 2 && (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                {(["physical", "apple"] as const).map((k) => (
                  <button
                    key={k}
                    className={chip(p[k])}
                    type="button"
                    aria-pressed={p[k]}
                    onClick={() => update({ [k]: !p[k] })}
                  >
                    <CheckCircle2
                      size={20}
                      className={p[k] ? "" : "opacity-30"}
                    />
                    {k === "apple"
                      ? "Apple Pay"
                      : t("Physical card", "需要实体卡")}
                  </button>
                ))}
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {t(
                  "Both are optional. We exclude inactive cards, flagged fee or reward gaps and known mandatory stakes.",
                  "两项均可不选。自动排除非活跃卡、费用或返现标为待核验的卡，以及已知强制锁仓的产品。",
                )}
              </p>
            </>
          )}
          {step === 3 && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                {(["usd", "other"] as const).map((k) => (
                  <label key={k} className="space-y-2 text-sm font-medium">
                    <span>
                      {k === "usd"
                        ? t("USD purchases", "美元消费")
                        : t(
                            "Other currencies in USD",
                            "非美元消费，折算成美元",
                          )}
                    </span>
                    <span className="flex items-center rounded-xl border border-zinc-400/30 px-4 text-xl">
                      $
                      <input
                        type="text"
                        inputMode="numeric"
                        className="min-w-0 flex-1 bg-transparent p-4 font-semibold tabular-nums"
                        value={p[k] || ""}
                        placeholder="0"
                        onChange={(e) => {
                          const raw = e.currentTarget.value;
                          if (/^\d{0,5}$/.test(raw))
                            update({ [k]: Number(raw) });
                        }}
                      />
                    </span>
                  </label>
                ))}
              </div>
              <p className="text-sm">
                {t("Annual spend", "全年消费")}{" "}
                <b>{money((p.usd + p.other) * 12)}</b> ·{" "}
                {t("Calculated on this device", "仅在本机计算")}
              </p>
            </>
          )}
          {step < 4 ? (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                className={secondary + " disabled:invisible"}
                disabled={!step}
                onClick={() => change(step - 1)}
              >
                <ArrowLeft size={16} />
                {t("Back", "上一步")}
              </button>
              <button
                type="button"
                className={primary}
                disabled={step === 3 && (!catalog.cards || !(p.usd + p.other))}
                onClick={() => {
                  if (step === 0) track("match_started");
                  if (step === 3 && catalog.cards)
                    track(
                      matchCards(catalog.cards, p).length
                        ? "match_completed"
                        : "match_empty",
                    );
                  change(step + 1);
                }}
              >
                {step === 3
                  ? t("Show matches", "生成报告")
                  : t("Continue", "下一步")}
                <ArrowRight size={17} />
              </button>
            </div>
          ) : (
            catalog.cards && (
              <>
                <div className="text-sm leading-6">
                  {regionNames[regions.indexOf(p.region)]} ·{" "}
                  {goalNames[goals.indexOf(p.goal)]} · {money(p.usd + p.other)}
                  {t("/mo", " / 月")} · {ranked.length}{" "}
                  {t("candidates", "张候选卡")}
                </div>
                {!top.length && (
                  <p role="status">
                    {t(
                      "No confirmed matches. Try removing a requirement. Unknown support is never treated as a match.",
                      "没有满足全部条件的记录。可返回调整条件，未知支持状态不会被当作匹配。",
                    )}
                  </p>
                )}
                {top.map((row, i) => {
                  const c = row.card;
                  return (
                    <article
                      key={c.slug}
                      className={
                        "grid items-center gap-4 rounded-2xl border p-4 sm:grid-cols-[148px_1fr_auto] " +
                        (i
                          ? "border-zinc-400/20"
                          : "border-emerald-500/50 bg-emerald-500/5")
                      }
                    >
                      <div className="hidden sm:block">
                        <CardVisual card={c} compact />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="shrink-0 sm:hidden">
                            <CalculatorCard
                              card={c}
                              locale={locale}
                              onPreview={setPreview}
                            />
                          </div>
                          <Link
                            href={localePath(locale, "/cards/" + c.slug)}
                            className="min-w-0 flex-1 font-bold hover:underline"
                          >
                            #{i + 1}　{c.name}
                          </Link>
                          <FavoriteButton
                            name={c.name}
                            slug={c.slug}
                            locale={locale}
                          />
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400">
                          {t("Rewards", "返现")} {money(row.annualCashback)} ·{" "}
                          {t("Fees", "费用")} {money(row.totalFees)} ·{" "}
                          {c.network}
                        </p>
                        <p className="text-xs">
                          {c.eligibility.cnEligibility === "passport-only" &&
                          p.region === "cn"
                            ? t(
                                "Check overseas proof requirements",
                                "需核实海外证明要求",
                              )
                            : c.verifiedAt
                              ? t("Review date ", "记录日期 ") + c.verifiedAt
                              : t("Review date unknown", "核验日期未知")}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-zinc-400/20 pt-2 sm:block sm:border-0 sm:pt-0 sm:text-right">
                        <div className="text-xs">{metric}</div>
                        <strong className="text-2xl tabular-nums">
                          {money(fees ? row.totalFees : row.netAnnualUsd)}
                        </strong>
                      </div>
                    </article>
                  );
                })}
                <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                  {t(
                    "Estimated base rewards after monthly caps, minus issuance, recurring, conversion and FX fees. Excludes token price changes and special tiers. Confirm current terms and residency with each issuer.",
                    "按基础返现与月上限估算，扣除开卡、持有、兑换和外汇费用。未计入代币波动和特殊等级，请向发卡方核实条款和居住要求。",
                  )}
                </p>
                <div className="flex flex-wrap gap-2">
                  {top.length > 1 && (
                    <Link
                      className={primary}
                      href={localePath(
                        locale,
                        comparePath(top.map((r) => r.card.slug)),
                      )}
                    >
                      {t("Compare cards", "对比候选卡")}
                    </Link>
                  )}
                  {top.length > 0 && (
                    <ReportImage
                      locale={locale}
                      title={metric}
                      subtitle={
                        goalNames[goals.indexOf(p.goal)] +
                        " · " +
                        money(p.usd + p.other) +
                        t("/month", " / 月")
                      }
                      lines={top.map((r) => ({
                        name: r.card.name,
                        metric: money(fees ? r.totalFees : r.netAnnualUsd),
                        note:
                          t("Base rewards ", "基础返现 ") +
                          r.card.rewards.baseCashbackPct +
                          "%",
                      }))}
                    />
                  )}
                  <button type="button" onClick={share} className={secondary}>
                    <Copy size={16} />
                    {copied === "ok"
                      ? t("Copied", "已复制")
                      : t("Copy plan link", "复制方案链接")}
                  </button>
                  <button
                    type="button"
                    onClick={() => change(0)}
                    className={secondary}
                  >
                    {t("Edit answers", "调整条件")}
                  </button>
                </div>
                {copied && copied !== "ok" && (
                  <input
                    readOnly
                    onFocus={(e) => e.target.select()}
                    aria-label={t("Plan link", "方案链接")}
                    className="w-full bg-transparent"
                    value={copied}
                  />
                )}
                <p className="text-xs text-zinc-500">
                  {t(
                    "Anyone with the link can see your answers and spend. Results recalculate using the latest catalog.",
                    "持有链接的人可看到地区、条件和金额。打开链接会按最新数据重新计算。",
                  )}
                </p>
              </>
            )
          )}
        </div>
      </section>
      <Link className={secondary + " mt-3"} href={localePath(locale, "/trust")}>
        {t("How we check card data", "了解数据核验方法")} ↗
      </Link>
    </div>
  );
}
