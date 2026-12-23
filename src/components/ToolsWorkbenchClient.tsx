"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Info,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { CryptoCard, Locale } from "@/types/card";
import {
  BIN_SAMPLE_DB,
  OVERSEAS_SIMS,
  POA_DOCUMENTS,
  SMS_GUIDE_OPTIONS,
  type ToolSlug,
} from "@/data/tools";
import { getAffiliateLink } from "@/config/affiliates";
import { CalculatorClient } from "./CalculatorClient";
import { CnEligibilityBadge } from "./StatusPill";
import {
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassTabs,
} from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { annualBreakEven, depositQuote } from "@/lib/calculator";
import { localePath } from "@/lib/i18n";

interface ToolsWorkbenchClientProps {
  tool: ToolSlug;
  cards: CryptoCard[];
  locale: Locale;
}

export function ToolsWorkbenchClient({
  tool,
  cards,
  locale,
}: ToolsWorkbenchClientProps) {
  switch (tool) {
    case "spend-friction":
      return <SpendFrictionTool locale={locale} />;
    case "net-cashback":
      return <CalculatorClient cards={cards} locale={locale} />;
    case "deposit-calc":
      return <DepositCalcTool locale={locale} />;
    case "breakeven":
      return <BreakevenTool cards={cards} locale={locale} />;
    case "bin-lookup":
      return <BinLookupTool locale={locale} />;
    case "no-kyc":
      return <NoKycCardsTool cards={cards} locale={locale} />;
    case "poa-guide":
      return <PoaGuideTool locale={locale} />;
    case "overseas-sim":
      return <OverseasSimTool locale={locale} />;
    case "sms-verify":
      return <SmsVerifyTool locale={locale} />;
  }
}

/* 1. 消费磨损计算 — Spend Friction Calculator */
function SpendFrictionTool({ locale }: { locale: Locale }) {
  const [amount, setAmount] = useState(500);
  const [convPct, setConvPct] = useState(1.0);
  const [fxPct, setFxPct] = useState(1.2);
  const [topupPct, setTopupPct] = useState(0);
  const [cashbackPct, setCashbackPct] = useState(1.0);
  const [isNonUsd, setIsNonUsd] = useState(true);

  const effectiveFx = isNonUsd ? fxPct : 0;
  const grossFeePct = convPct + effectiveFx + topupPct;
  const grossFeeUsd = (amount * grossFeePct) / 100;
  const cashbackUsd = (amount * cashbackPct) / 100;
  const netFrictionUsd = grossFeeUsd - cashbackUsd;
  const netFrictionPct = amount > 0 ? (netFrictionUsd / amount) * 100 : 0;
  const totalOutOfPocket = amount + netFrictionUsd;
  const isGain = netFrictionUsd < 0;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-toolbar p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              {locale === "zh" ? "输入交易参数" : "Transaction Parameters"}
            </h2>
            <Switch
              size="sm"
              color="#10b981"
              checked={isNonUsd}
              onChange={setIsNonUsd}
              label={
                locale === "zh" ? "非美元外币消费 (计入 FX)" : "Non-USD FX spend"
              }
            />
          </div>

          <RangeSlider
            label={locale === "zh" ? "单笔消费金额 (USD 等值)" : "Purchase Amount (USD)"}
            min={10}
            max={5000}
            step={10}
            value={amount}
            onChange={setAmount}
            color="#10b981"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <RangeSlider
              label={locale === "zh" ? "兑换/点差费 (%)" : "Conversion Spread (%)"}
              min={0}
              max={5}
              step={0.1}
              value={convPct}
              onChange={setConvPct}
              color="#6366f1"
            />
            <RangeSlider
              label={locale === "zh" ? "非美元换汇 FX (%)" : "Non-USD FX Fee (%)"}
              min={0}
              max={5}
              step={0.1}
              value={fxPct}
              onChange={setFxPct}
              color="#0ea5e9"
            />
            <RangeSlider
              label={locale === "zh" ? "充值/入金手续费 (%)" : "Top-up Fee (%)"}
              min={0}
              max={5}
              step={0.1}
              value={topupPct}
              onChange={setTopupPct}
              color="#f59e0b"
            />
            <RangeSlider
              label={locale === "zh" ? "实得返现比例 (%)" : "Cashback Rate (%)"}
              min={0}
              max={8}
              step={0.1}
              value={cashbackPct}
              onChange={setCashbackPct}
              color="#10b981"
            />
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-hero p-6 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {isGain
                ? locale === "zh"
                  ? "实算净赚"
                  : "Net Reward"
                : locale === "zh"
                  ? "真实净磨损"
                  : "True Net Friction"}
            </span>
            <GlassBadge
              className={
                isGain
                  ? "bg-emerald-600 text-white"
                  : "bg-rose-600 text-white"
              }
            >
              {isGain ? "Gain" : "Cost"}
            </GlassBadge>
          </div>

          <GlassCard className="p-5 space-y-1">
            <p
              className={`text-4xl font-extrabold tabular-nums ${
                isGain
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {netFrictionPct > 0 ? "-" : "+"}
              {Math.abs(netFrictionPct).toFixed(2)}%
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              {locale === "zh" ? "净差额：" : "Net delta: "}
              <strong>
                {netFrictionUsd >= 0 ? "-" : "+"}$
                {Math.abs(netFrictionUsd).toFixed(2)}
              </strong>{" "}
              / ${amount.toFixed(2)}
            </p>
          </GlassCard>

          <dl className="divide-y divide-slate-900/10 dark:divide-white/10 text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-600 dark:text-slate-400">
                {locale === "zh" ? "总手续费 (含 FX/充值)" : "Gross Fees + FX"}
              </dt>
              <dd className="font-mono font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
                +${grossFeeUsd.toFixed(2)} ({grossFeePct.toFixed(2)}%)
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-600 dark:text-slate-400">
                {locale === "zh" ? "预计返现抵扣" : "Cashback Offset"}
              </dt>
              <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                -${cashbackUsd.toFixed(2)} ({cashbackPct.toFixed(2)}%)
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="font-semibold text-slate-900 dark:text-white">
                {locale === "zh" ? "折算实际掏出" : "Effective Out-of-Pocket"}
              </dt>
              <dd className="font-mono text-base font-extrabold text-slate-950 dark:text-white tabular-nums">
                ${totalOutOfPocket.toFixed(2)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

/* 3. 入金到账计算 — Deposit & Arrival Calculator */
function DepositCalcTool({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState<"budget" | "target">("budget");
  const [inputAmount, setInputAmount] = useState("1000");
  const [topupFeePct, setTopupFeePct] = useState("1.2");
  const [networkGasUsd, setNetworkGasUsd] = useState("1");
  const [fixedFeeUsd, setFixedFeeUsd] = useState("");

  const { received, requiredSend, insufficient } = depositQuote(
    mode, Number(inputAmount), Number(topupFeePct), Number(networkGasUsd), Number(fixedFeeUsd)
  );
  const totalFees = Math.max(0, requiredSend - received);
  const totalFeePct = requiredSend > 0 ? (totalFees / requiredSend) * 100 : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7 rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-toolbar p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">
            {locale === "zh" ? "计算方向" : "Calculation Mode"}
          </h2>
          <GlassTabs
            aria-label="Deposit mode"
            size="md"
            value={mode}
            onValueChange={(v) => setMode(v as "budget" | "target")}
            options={[
              {
                value: "budget",
                label: locale === "zh" ? "按转出预算算到账" : "By Budget",
              },
              {
                value: "target",
                label: locale === "zh" ? "按目标到账反推" : "By Target Arrival",
              },
            ]}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: mode === "budget"
                ? locale === "zh" ? "钱包总预算 (USD)" : "Wallet budget (USD)"
                : locale === "zh" ? "目标到账 (USD)" : "Target arrival (USD)",
              value: inputAmount, set: setInputAmount, max: 1000000 },
            { label: locale === "zh" ? "平台入金费率 (%)" : "Top-up fee (%)", value: topupFeePct, set: setTopupFeePct, max: 99.99 },
            { label: locale === "zh" ? "链上 Gas (USD)" : "Chain gas (USD)", value: networkGasUsd, set: setNetworkGasUsd, max: 10000 },
            { label: locale === "zh" ? "固定入账费 (USD)" : "Fixed fee (USD)", value: fixedFeeUsd, set: setFixedFeeUsd, max: 10000 },
          ].map(field => (
            <label key={field.label} className="text-sm font-medium">{field.label}
              <input type="number" min={0} max={field.max} step="0.01" inputMode="decimal"
                value={field.value} placeholder="0" onFocus={e => e.currentTarget.select()}
                onChange={e => {
                  const raw = e.target.value;
                  if (/^\d*(\.\d{0,2})?$/.test(raw) && Number(raw) <= field.max) field.set(raw);
                }}
                className="mt-2 w-full rounded-xl border border-zinc-300 bg-transparent p-3 text-base tabular-nums dark:border-zinc-700" />
            </label>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {locale === "zh" ? "从预算先扣 Gas，再按余额收取比例费，最后扣固定费。到账向下取整到美分，目标反推向上取整。" :
            "Subtract gas, apply the percentage fee, then subtract the fixed fee. Arrival rounds down and required budget rounds up to cents."}
        </p>
        {insufficient && <p role="alert" className="text-sm text-amber-700 dark:text-amber-300">
          {locale === "zh" ? "到账金额为零，请提高预算或目标金额。" : "Zero arrival. Increase the budget or target."}
        </p>}
      </div>

      <div className="lg:col-span-5 rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-hero p-6 space-y-5">
        <GlassCard className="p-5 space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-300">
            {mode === "budget"
              ? locale === "zh"
                ? "预计卡内实际到账"
                : "Estimated Card Arrival"
              : locale === "zh"
                ? "需要准备的总转出金额"
                : "Required Total to Send"}
          </p>
          <p className="break-words text-3xl sm:text-4xl font-extrabold text-teal-700 dark:text-teal-400 tabular-nums">
            ${(mode === "budget" ? received : requiredSend).toFixed(2)}
          </p>
        </GlassCard>

        <dl className="divide-y divide-slate-900/10 dark:divide-white/10 text-sm">
          <div className="flex justify-between py-2.5">
            <dt className="text-slate-600 dark:text-slate-400">
              {locale === "zh" ? "钱包实际扣款" : "Total Wallet Outflow"}
            </dt>
            <dd className="font-mono font-semibold text-slate-950 dark:text-white tabular-nums">
              ${requiredSend.toFixed(2)}
            </dd>
          </div>
          <div className="flex justify-between py-2.5">
            <dt className="text-slate-600 dark:text-slate-400">
              {locale === "zh" ? "卡内可用余额" : "Usable Card Balance"}
            </dt>
            <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              ${received.toFixed(2)}
            </dd>
          </div>
          <div className="flex justify-between py-2.5">
            <dt className="text-slate-600 dark:text-slate-400">
              {locale === "zh" ? "总入金损耗" : "Total Deposit Friction"}
            </dt>
            <dd className="font-mono font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
              -${totalFees.toFixed(2)} ({totalFeePct.toFixed(2)}%)
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* 4. 年费回本计算 — Annual Fee Break-Even Calculator */
function BreakevenTool({
  cards,
  locale,
}: {
  cards: CryptoCard[];
  locale: Locale;
}) {
  const [annualFee, setAnnualFee] = useState(99);
  const [issuanceFee, setIssuanceFee] = useState(10);
  const [cashbackPct, setCashbackPct] = useState(2.5);
  const [convFeePct, setConvFeePct] = useState(0.5);
  const [monthlyCap, setMonthlyCap] = useState("");
  const [includeIssuance, setIncludeIssuance] = useState(true);

  const paidCards = useMemo(
    () => cards.filter((c) => c.fees.annualFeeUsd > 0 || c.fees.monthlyFeeUsd > 0 || c.fees.virtualIssuanceUsd > 0).slice(0, 8),
    [cards]
  );

  const fixedCost = annualFee + (includeIssuance ? issuanceFee : 0);
  const netMarginPct = cashbackPct - convFeePct;
  const breakEvenAnnual = annualBreakEven(fixedCost, cashbackPct, convFeePct,
    monthlyCap === "" ? null : Number(monthlyCap));
  const breakEvenMonthly = breakEvenAnnual === null ? null : breakEvenAnnual / 12;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-toolbar p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              {locale === "zh" ? "固定成本与返现率" : "Fixed Fees & Net Rate"}
            </h2>
            <Switch
              size="sm"
              color="#0ea5e9"
              checked={includeIssuance}
              onChange={setIncludeIssuance}
              label={
                locale === "zh" ? "计入首年开卡费" : "Include issuance fee"
              }
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <RangeSlider
              label={locale === "zh" ? "年费及全年月费 (USD)" : "Annual + 12 monthly fees (USD)"}
              min={0}
              max={500}
              step={1}
              value={annualFee}
              onChange={setAnnualFee}
              color="#0ea5e9"
            />
            <RangeSlider
              label={locale === "zh" ? "开卡费 (USD)" : "Issuance Fee (USD)"}
              min={0}
              max={100}
              step={1}
              value={issuanceFee}
              onChange={setIssuanceFee}
              color="#6366f1"
            />
            <RangeSlider
              label={locale === "zh" ? "返现率 (%)" : "Cashback Rate (%)"}
              min={0}
              max={8}
              step={0.1}
              value={cashbackPct}
              onChange={setCashbackPct}
              color="#10b981"
            />
            <RangeSlider
              label={locale === "zh" ? "消费兑换损耗 (%)" : "Conversion Fee (%)"}
              min={0}
              max={4}
              step={0.1}
              value={convFeePct}
              onChange={setConvFeePct}
              color="#f59e0b"
            />
            <label className="text-sm font-medium sm:col-span-2">
              {locale === "zh" ? "每月返现金额上限 (USD，留空不限)" : "Monthly cashback cap (USD, blank for unlimited)"}
              <input type="number" min="0" step="0.01" value={monthlyCap}
                onChange={e => setMonthlyCap(Number(e.target.value) < 0 ? "0" : e.target.value)}
                className="mt-2 w-full rounded-xl border border-zinc-300 bg-transparent p-3 dark:border-zinc-700"/>
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-hero p-6 flex flex-col justify-between gap-4">
          <GlassCard className="p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-300">
              {locale === "zh"
                ? "回本所需月均消费"
                : "Monthly Spend to Break Even"}
            </p>
            <p className="text-4xl font-extrabold text-sky-700 dark:text-sky-400 tabular-nums">
              {breakEvenMonthly !== null
                ? `$${Math.ceil(breakEvenMonthly).toLocaleString()}`
                : locale === "zh"
                  ? "无法回本"
                  : "Never"}
            </p>
            {breakEvenAnnual === null && <p className="text-xs">
              {netMarginPct <= 0
                ? locale === "zh" ? "每笔返现不足以抵消费率。" : "Rewards do not exceed transaction fees."
                : locale === "zh" ? "即使每月拿满返现，也无法覆盖费用。" : "Even the maximum monthly reward cannot cover fees."}
            </p>}
            {breakEvenAnnual !== null && (
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {locale === "zh"
                  ? `年度累计需消费 $${Math.ceil(breakEvenAnnual).toLocaleString()}`
                  : `$${Math.ceil(breakEvenAnnual).toLocaleString()} / year total`}
              </p>
            )}
          </GlassCard>

          <dl className="divide-y divide-slate-900/10 dark:divide-white/10 text-sm">
            <div className="flex justify-between py-2">
              <dt className="text-slate-600 dark:text-slate-400">
                {locale === "zh" ? "首年固定成本" : "Year-1 Fixed Cost"}
              </dt>
              <dd className="font-mono font-semibold text-slate-950 dark:text-white tabular-nums">
                ${fixedCost.toFixed(0)}
              </dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-slate-600 dark:text-slate-400">
                {locale === "zh" ? "净返现利差" : "Net Reward Margin"}
              </dt>
              <dd
                className={`font-mono font-semibold tabular-nums ${
                  netMarginPct > 0
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {netMarginPct >= 0 ? "+" : ""}
                {netMarginPct.toFixed(2)}%
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Quick preset table from real cards */}
      <div className="rounded-[28px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424] p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-950 dark:text-white">
          {locale === "zh"
            ? "点击一键载入常见收费卡参数"
            : "Load Real Card Fee Presets"}
        </h3>
        <div className="flex flex-wrap gap-2">
          {paidCards.map((c) => (
            <GlassButton
              key={c.slug}
              size="sm"
              material="clear"
              onClick={() => {
                setAnnualFee(c.fees.annualFeeUsd + 12 * c.fees.monthlyFeeUsd);
                setMonthlyCap(c.rewards.monthlyCapUsd?.toString() ?? "");
                setIssuanceFee(c.fees.virtualIssuanceUsd);
                setCashbackPct(c.rewards.baseCashbackPct);
                setConvFeePct(c.fees.cryptoConversionPct);
              }}
            >
              {c.name} (${c.fees.annualFeeUsd + 12 * c.fees.monthlyFeeUsd}/yr · {c.rewards.baseCashbackPct}%)
            </GlassButton>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 5. 卡 BIN 查询 — Card BIN Lookup */
function BinLookupTool({ locale }: { locale: Locale }) {
  const [binQuery, setBinQuery] = useState("");
  const cleanDigits = binQuery.replace(/\D/g, "").slice(0, 8);

  const exactMatch = useMemo(() => {
    if (cleanDigits.length < 6) return null;
    return (
      BIN_SAMPLE_DB.find(
        (b) =>
          cleanDigits.startsWith(b.prefix)
      ) ?? null
    );
  }, [cleanDigits]);

  const inferredNetwork = useMemo(() => {
    if (!cleanDigits) return null;
    if (cleanDigits.startsWith("4")) return "Visa";
    if (/^(5[1-5]|2[2-7])/.test(cleanDigits)) return "Mastercard";
    if (/^3[47]/.test(cleanDigits)) return "American Express";
    if (/^6(011|5)/.test(cleanDigits)) return "Discover";
    if (/^35/.test(cleanDigits)) return "JCB";
    if (/^62/.test(cleanDigits)) return "UnionPay";
    return locale === "zh" ? "未知卡组织前缀" : "Unknown Network Prefix";
  }, [cleanDigits, locale]);

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-toolbar p-6 space-y-4">
        <div className="max-w-lg space-y-2">
          <label
            htmlFor="bin-input"
            className="text-sm font-medium text-neutral-900 dark:text-white"
          >
            {locale === "zh"
              ? "仅输入前 6–8 位，查询本地样本，切勿输入完整卡号"
              : "Enter 6–8 digits for local sample lookup. Never enter a full card number."}
          </label>
          <GlassInput
            id="bin-input"
            size="lg"
            value={binQuery}
            onValueChange={(v) => setBinQuery(v.replace(/\D/g, "").slice(0, 8))}
            placeholder="491722 / 535599 / 428837..."
            clearLabel={locale === "zh" ? "清空" : "Clear"}
            start={<CreditCard />}
            className="w-full"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {locale === "zh" ? "示例卡段：" : "Quick samples:"}
          </span>
          {BIN_SAMPLE_DB.slice(0, 6).map((b) => (
            <GlassButton
              key={b.prefix}
              size="sm"
              material="clear"
              onClick={() => setBinQuery(b.prefix)}
            >
              {b.prefix} ({b.countryCode})
            </GlassButton>
          ))}
        </div>
      </div>

      {cleanDigits.length > 0 && cleanDigits.length < 6 && <p role="status" className="text-sm">
        {locale === "zh" ? "至少输入 6 位才能匹配样本。" : "Enter at least 6 digits to match a sample."}
      </p>}
      {cleanDigits.length >= 6 && (
        <div className="rounded-[28px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424] p-6 space-y-4">
          {exactMatch ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-2xl font-extrabold text-slate-950 dark:text-white tabular-nums">
                    {exactMatch.prefix}
                  </span>
                  <GlassBadge className="bg-indigo-600 text-white">
                    {exactMatch.network}
                  </GlassBadge>
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {exactMatch.country} ({exactMatch.countryCode})
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <InfoTile
                  label={locale === "zh" ? "卡类型" : "Card Type"}
                  value={`${exactMatch.type} · ${exactMatch.tier}`}
                />
                <InfoTile
                  label={locale === "zh" ? "发卡项目/银行" : "Issuer / Program"}
                  value={exactMatch.issuer}
                />
                <InfoTile
                  label={locale === "zh" ? "发行地区" : "Region"}
                  value={exactMatch.country}
                />
                <InfoTile
                  label={locale === "zh" ? "常见结算币种" : "Currency"}
                  value={exactMatch.currency}
                />
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-500/12 p-4 text-sm text-indigo-950 dark:text-indigo-200">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
                <p>{exactMatch.aiNote[locale]}</p>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {locale === "zh"
                  ? `卡组织基础规则识别：${inferredNetwork}`
                  : `Basic network prefix match: ${inferredNetwork}`}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {locale === "zh"
                  ? "该前缀暂未收录在内置本地高频 U 卡样本库中；请仅参考卡组织规则，切勿在任何网站输入完整 16 位卡号或 CVV。"
                  : "This prefix is not in the built-in sample table. Only standard network identification is shown—never share full 16-digit PAN or CVV."}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Built-in Reference Table */}
      <div className="overflow-hidden rounded-[28px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.04] text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3 pl-5 pr-3">BIN</th>
                <th className="py-3 px-3">{locale === "zh" ? "卡组织" : "Network"}</th>
                <th className="py-3 px-3">{locale === "zh" ? "类型 / 等级" : "Type / Tier"}</th>
                <th className="py-3 px-3">{locale === "zh" ? "发行地区" : "Region"}</th>
                <th className="py-3 pl-3 pr-5">{locale === "zh" ? "AI / 扣费备注" : "Billing Note"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              {BIN_SAMPLE_DB.map((b) => (
                <tr
                  key={b.prefix}
                  className="hover:bg-slate-50/80 dark:hover:bg-white/[0.04]"
                >
                  <td className="py-3 pl-5 pr-3 font-mono font-bold text-slate-950 dark:text-white tabular-nums">
                    {b.prefix}
                  </td>
                  <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                    {b.network}
                  </td>
                  <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                    {b.type} · {b.tier}
                  </td>
                  <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                    {b.country}
                  </td>
                  <td className="py-3 pl-3 pr-5 text-xs text-slate-500 dark:text-slate-400 max-w-sm">
                    {b.aiNote[locale]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* 7. 无需 KYC 卡 — Low / No-KYC & Self-Custody Finder */
function NoKycCardsTool({
  cards,
  locale,
}: {
  cards: CryptoCard[];
  locale: Locale;
}) {
  const [filterMode, setFilterMode] = useState<"all" | "self-custody" | "cn">("all");
  const filtered = useMemo(() => {
    return cards.filter((c) => {
      if (filterMode === "self-custody") return c.custody === "self-custody";
      if (filterMode === "cn") {
        return (
          c.eligibility.cnEligibility === "supported" ||
          c.eligibility.cnEligibility === "passport-only"
        );
      }
      return (
        c.custody === "self-custody" ||
        c.eligibility.cnEligibility === "supported" ||
        c.eligibility.cnEligibility === "passport-only"
      );
    });
  }, [cards, filterMode]);

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-toolbar p-5 space-y-4">
        <div className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <p className="leading-relaxed">
            {locale === "zh"
              ? "合规提示：正规 Visa / Mastercard 发卡方按反洗钱要求普遍需要基础身份认证。若你更注重资金控制与低门槛开卡，建议优先筛选链上自托管卡或仅需护照/轻量化认证的卡片，避免使用来源不明的“完全黑卡”。"
              : "Compliance note: Regulated Visa/Mastercard programs generally require basic KYC under AML rules. For maximum privacy and asset control, prioritize self-custody on-chain cards or passport-friendly programs over unregulated anonymous cards."}
          </p>
        </div>

        <GlassTabs
          aria-label="Privacy card filter"
          size="md"
          value={filterMode}
          onValueChange={(v) => setFilterMode(v as "all" | "self-custody" | "cn")}
          options={[
            { value: "all", label: locale === "zh" ? "全部低门槛/自托管" : "All Low-Friction" },
            { value: "self-custody", label: locale === "zh" ? "链上自托管" : "Self-Custody" },
            { value: "cn", label: locale === "zh" ? "CN / 护照友好" : "CN / Passport Friendly" },
          ]}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 24).map((card) => {
          const aff = getAffiliateLink(card.slug, card);
          return (
            <div
              key={card.slug}
              className="flex flex-col rounded-[24px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424] p-5 gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Link
                    href={`${localePath(locale, `/cards/${card.slug}`)}`}
                    className="font-bold text-slate-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {card.name}
                  </Link>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {card.network} · {card.custody}
                  </p>
                </div>
                <CnEligibilityBadge
                  status={card.eligibility.cnEligibility}
                  locale={locale}
                />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                {card.eligibility.cnKycNote[locale]}
              </p>
              <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {card.rewards.baseCashbackPct}% · FX{" "}
                  {card.fees.fxNonUsdPct}%
                </span>
                <GlassButton
                  asChild
                  size="sm"
                  material="tinted"
                  icon={<ArrowUpRight />}
                  className="bg-slate-950 text-white dark:bg-emerald-600"
                >
                  <a
                    href={aff.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                  >
                    {locale === "zh" ? "查看" : "View"}
                  </a>
                </GlassButton>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 8. 地址证明 — Proof of Address Guide */
function PoaGuideTool({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<"all" | "high" | "rejected">("all");
  const [checked, setChecked] = useState<number[]>([]);
  const checks = locale === "zh" ? [
    "发卡方接受这类证明文件", "文件签发日期在要求的有效期内",
    "姓名与申请资料一致", "完整住址与申请时填写的地址一致",
    "文件清晰完整，格式符合上传要求",
  ] : [
    "The issuer accepts this document type", "Issue date falls within the required period",
    "Name matches the application", "Full address matches the application",
    "File is legible, complete and in an accepted format",
  ];
  const docs = useMemo(
    () =>
      filter === "all"
        ? POA_DOCUMENTS
        : POA_DOCUMENTS.filter((d) => d.accepted === filter),
    [filter]
  );

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl lg-backdrop-toolbar p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold">{locale === "zh" ? "提交前自查" : "Before you submit"} · {checked.length}/{checks.length}</h2>
          <button className="text-sm underline" onClick={() => setChecked([])}>{locale === "zh" ? "重置" : "Reset"}</button>
        </div>
        <progress aria-label={locale === "zh" ? "自查进度" : "Checklist progress"} className="block h-2 w-full accent-emerald-600" max={checks.length} value={checked.length} />
        <div className="grid gap-3 sm:grid-cols-2">
          {checks.map((item, i) => <label key={item} className="flex cursor-pointer items-center gap-3 text-sm">
            <input type="checkbox" className="size-4 shrink-0 accent-emerald-600" checked={checked.includes(i)}
              onChange={() => setChecked(old => old.includes(i) ? old.filter(n => n !== i) : [...old, i])} />
            {item}
          </label>)}
        </div>
      </section>
      <div className="rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-toolbar p-5 flex flex-wrap items-center justify-between gap-4">
        <GlassTabs
          aria-label="POA filter"
          size="md"
          value={filter}
          onValueChange={(v) => setFilter(v as "all" | "high" | "rejected")}
          options={[
            { value: "all", label: locale === "zh" ? "全部材料" : "All Docs" },
            { value: "high", label: locale === "zh" ? "高通过率" : "High Trust" },
            { value: "rejected", label: locale === "zh" ? "易被拒/禁用" : "Rejected" },
          ]}
        />
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {locale === "zh"
            ? "以下为常见材料示例，以发卡方最新要求为准。"
            : "Examples only. Check your issuer’s current requirements."}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {docs.map((doc) => {
          const isHigh = doc.accepted === "high";
          const isRejected = doc.accepted === "rejected";
          return (
            <div
              key={doc.id}
              className="rounded-[24px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424] p-5 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isHigh ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : isRejected ? (
                    <AlertTriangle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  ) : (
                    <Info className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  )}
                  <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                    {doc.title[locale]}
                  </h3>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isHigh
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : isRejected
                        ? "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                  }`}
                >
                  {doc.freshness[locale]}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {doc.note[locale]}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 9. 境外手机卡 — Overseas SIM / eSIM Picker */
function OverseasSimTool({ locale }: { locale: Locale }) {
  const [region, setRegion] = useState<string>("all");
  const [query, setQuery] = useState("");

  const options = [
    { value: "all", label: locale === "zh" ? "全部地区" : "All Regions" },
    { value: "HK", label: locale === "zh" ? "中国香港 (HK)" : "Hong Kong" },
    { value: "UK", label: locale === "zh" ? "英国 (UK)" : "United Kingdom" },
    { value: "US", label: locale === "zh" ? "美国 (US)" : "United States" },
    { value: "SG", label: locale === "zh" ? "新加坡 (SG)" : "Singapore" },
    { value: "JP", label: locale === "zh" ? "日本 (JP)" : "Japan" },
    { value: "Global", label: locale === "zh" ? "全球纯流量" : "Global Data" },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OVERSEAS_SIMS.filter((s) => {
      if (region !== "all" && s.region !== region) return false;
      if (q) {
        const text = `${s.carrier} ${s.country.en} ${s.country.zh} ${s.bestFor.en} ${s.bestFor.zh}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [region, query]);

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-toolbar p-5 grid gap-4 md:grid-cols-12 items-end">
        <div className="md:col-span-7 flex flex-col gap-2">
          <label
            htmlFor="sim-search"
            className="text-sm font-medium text-neutral-900 dark:text-white"
          >
            {locale === "zh" ? "搜索运营商或用途" : "Search carrier or use case"}
          </label>
          <GlassInput
            id="sim-search"
            size="lg"
            value={query}
            onValueChange={setQuery}
            placeholder="giffgaff / Tello / Club Sim / eSIM..."
            clearLabel={locale === "zh" ? "清空" : "Clear"}
            start={<Search />}
            className="w-full"
          />
        </div>
        <div className="md:col-span-5">
          <GlassSelect
            label={locale === "zh" ? "按国家/地区筛选" : "Filter by Region"}
            value={region}
            onValueChange={(v) => setRegion(v ?? "all")}
            options={options}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((sim) => (
          <div
            key={sim.id}
            className="rounded-[24px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424] p-5 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
                  <Smartphone className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                    {sim.carrier}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {sim.country[locale]} · {sim.format}
                  </p>
                </div>
              </div>
            </div>

            <dl className="space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">
                  {locale === "zh" ? "保号/月租" : "Cost"}
                </dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100 text-right">
                  {sim.monthlyCost[locale]}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">
                  {locale === "zh" ? "漫游短信" : "Roaming SMS"}
                </dt>
                <dd className="font-medium text-emerald-700 dark:text-emerald-400 text-right">
                  {sim.roamingSms[locale]}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">KYC</dt>
                <dd className="text-slate-700 dark:text-slate-300 text-right">
                  {sim.kycLevel[locale]}
                </dd>
              </div>
            </dl>

            <p className="border-t border-slate-100 dark:border-white/10 pt-2.5 text-xs text-slate-600 dark:text-slate-400">
              {sim.bestFor[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 10. 接码平台 — SMS Verification & OTP Risk Guide */
function SmsVerifyTool({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-hero p-6 flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
        <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
        <p className="leading-relaxed">
          {locale === "zh"
            ? "安全建议：涉及到 U 卡、银行、交易所及主 AI 订阅账户，强烈建议使用自己长期掌控的实体卡或正规 eSIM 保号方案。接码平台仅适合一次性测试，切勿用于任何资金账户的 2FA 或 3DS 验证。"
            : "Security guideline: For crypto cards, banks, exchanges, and primary AI subscriptions, always use a personal long-term SIM/eSIM. Never bind shared disposable SMS services to financial 2FA or 3DS payment verification."}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {SMS_GUIDE_OPTIONS.map((opt) => {
          const isLow = opt.risk === "low";
          const isHigh = opt.risk === "high";
          return (
            <div
              key={opt.id}
              className="rounded-[24px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424] p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {opt.title[locale]}
                </h3>
                <GlassBadge
                  className={
                    isLow
                      ? "bg-emerald-600 text-white"
                      : isHigh
                        ? "bg-rose-600 text-white"
                        : "bg-amber-600 text-white"
                  }
                >
                  {isLow ? "Safe" : isHigh ? "Risk" : "Caution"}
                </GlassBadge>
              </div>

              <div className="flex flex-wrap gap-3 text-xs">
                <span className="rounded-full bg-slate-100 dark:bg-white/10 px-3 py-1 font-medium text-slate-800 dark:text-slate-200">
                  {opt.cost[locale]}
                </span>
                <span className="rounded-full bg-slate-100 dark:bg-white/10 px-3 py-1 font-medium text-slate-700 dark:text-slate-300">
                  {opt.permanence[locale]}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {opt.verdict[locale]}
              </p>

              <div className="grid gap-3 sm:grid-cols-2 pt-2 border-t border-slate-100 dark:border-white/10 text-xs">
                <div>
                  <p className="font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                    {locale === "zh" ? "适用场景" : "Good for"}
                  </p>
                  <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                    {opt.suitableFor[locale].map((x) => (
                      <li key={x}>• {x}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-rose-600 dark:text-rose-400 mb-1">
                    {locale === "zh" ? "应避免" : "Avoid for"}
                  </p>
                  <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                    {opt.avoidFor[locale].map((x) => (
                      <li key={x}>• {x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InfoTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 dark:bg-white/[0.04] p-3.5 ring-1 ring-slate-100 dark:ring-white/10">
      <p className="text-[11px] text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}
