"use client";

import { useState } from "react";
import type { Locale } from "@/types/card";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { NumberFlowGroup, RollingNumber } from "@/components/RollingNumber";
import { depositQuote } from "@/lib/calculator";

const USD_CENTS = {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
} as const;

const PCT_TWO = {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
} as const;

export function DepositCalcTool({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState<"budget" | "target">("budget");
  const [inputAmount, setInputAmount] = useState("1000");
  const [topupFeePct, setTopupFeePct] = useState("1.2");
  const [networkGasUsd, setNetworkGasUsd] = useState("1");
  const [fixedFeeUsd, setFixedFeeUsd] = useState("");

  const { received, requiredSend, insufficient } = depositQuote(
    mode,
    Number(inputAmount),
    Number(topupFeePct),
    Number(networkGasUsd),
    Number(fixedFeeUsd)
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
            {
              label:
                mode === "budget"
                  ? locale === "zh"
                    ? "钱包总预算 (USD)"
                    : "Wallet budget (USD)"
                  : locale === "zh"
                    ? "目标到账 (USD)"
                    : "Target arrival (USD)",
              value: inputAmount,
              set: setInputAmount,
              max: 1000000,
            },
            {
              label: locale === "zh" ? "平台入金费率 (%)" : "Top-up fee (%)",
              value: topupFeePct,
              set: setTopupFeePct,
              max: 99.99,
            },
            {
              label: locale === "zh" ? "链上 Gas (USD)" : "Chain gas (USD)",
              value: networkGasUsd,
              set: setNetworkGasUsd,
              max: 10000,
            },
            {
              label: locale === "zh" ? "固定入账费 (USD)" : "Fixed fee (USD)",
              value: fixedFeeUsd,
              set: setFixedFeeUsd,
              max: 10000,
            },
          ].map((field) => (
            <label key={field.label} className="text-sm font-medium">
              {field.label}
              <input
                type="number"
                min={0}
                max={field.max}
                step="0.01"
                inputMode="decimal"
                value={field.value}
                placeholder="0"
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) => {
                  const raw = e.target.value;
                  if (/^\d*(\.\d{0,2})?$/.test(raw) && Number(raw) <= field.max) {
                    field.set(raw);
                  }
                }}
                className="mt-2 w-full rounded-xl border border-zinc-300 bg-transparent p-3 text-base tabular-nums dark:border-zinc-700"
              />
            </label>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {locale === "zh"
            ? "从预算先扣 Gas，再按余额收取比例费，最后扣固定费。到账向下取整到美分，目标反推向上取整。"
            : "Subtract gas, apply the percentage fee, then subtract the fixed fee. Arrival rounds down and required budget rounds up to cents."}
        </p>
        {insufficient && (
          <p role="alert" className="text-sm text-amber-700 dark:text-amber-300">
            {locale === "zh"
              ? "到账金额为零，请提高预算或目标金额。"
              : "Zero arrival. Increase the budget or target."}
          </p>
        )}
      </div>

      <NumberFlowGroup>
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
              <RollingNumber
                value={mode === "budget" ? received : requiredSend}
                format={USD_CENTS}
              />
            </p>
          </GlassCard>

          <dl className="divide-y divide-slate-900/10 dark:divide-white/10 text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-600 dark:text-slate-400">
                {locale === "zh" ? "钱包实际扣款" : "Total Wallet Outflow"}
              </dt>
              <dd className="font-mono font-semibold text-slate-950 dark:text-white tabular-nums">
                <RollingNumber value={requiredSend} format={USD_CENTS} />
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-600 dark:text-slate-400">
                {locale === "zh" ? "卡内可用余额" : "Usable Card Balance"}
              </dt>
              <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                <RollingNumber value={received} format={USD_CENTS} />
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-600 dark:text-slate-400">
                {locale === "zh" ? "总入金损耗" : "Total Deposit Friction"}
              </dt>
              <dd className="font-mono font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
                <RollingNumber
                  value={totalFees}
                  format={USD_CENTS}
                  prefix="-"
                />{" "}
                (
                <RollingNumber
                  value={totalFeePct}
                  format={PCT_TWO}
                  suffix="%"
                />
                )
              </dd>
            </div>
          </dl>
        </div>
      </NumberFlowGroup>
    </div>
  );
}
