"use client";

import { useState } from "react";
import type { Locale } from "@/types/card";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { NumberFlowGroup, RollingNumber } from "@/components/RollingNumber";
import { annualBreakEven } from "@/lib/calculator";

const USD_WHOLE = {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
} as const;

const PCT_TWO = {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
} as const;

export interface BreakevenCardPreset {
  slug: string;
  name: string;
  annualFeeUsd: number;
  monthlyFeeUsd: number;
  virtualIssuanceUsd: number;
  baseCashbackPct: number;
  cryptoConversionPct: number;
  monthlyCapUsd: number | null;
}

export function BreakevenTool({
  presets,
  locale,
}: {
  presets: BreakevenCardPreset[];
  locale: Locale;
}) {
  const [annualFee, setAnnualFee] = useState(99);
  const [issuanceFee, setIssuanceFee] = useState(10);
  const [cashbackPct, setCashbackPct] = useState(2.5);
  const [convFeePct, setConvFeePct] = useState(0.5);
  const [monthlyCap, setMonthlyCap] = useState("");
  const [includeIssuance, setIncludeIssuance] = useState(true);

  const fixedCost = annualFee + (includeIssuance ? issuanceFee : 0);
  const netMarginPct = cashbackPct - convFeePct;
  const breakEvenAnnual = annualBreakEven(
    fixedCost,
    cashbackPct,
    convFeePct,
    monthlyCap === "" ? null : Number(monthlyCap)
  );
  const breakEvenMonthly =
    breakEvenAnnual === null ? null : breakEvenAnnual / 12;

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
              label={
                locale === "zh"
                  ? "年费及全年月费 (USD)"
                  : "Annual + 12 monthly fees (USD)"
              }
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
              {locale === "zh"
                ? "每月返现金额上限 (USD，留空不限)"
                : "Monthly cashback cap (USD, blank for unlimited)"}
              <input
                type="number"
                min="0"
                step="0.01"
                value={monthlyCap}
                onChange={(e) =>
                  setMonthlyCap(Number(e.target.value) < 0 ? "0" : e.target.value)
                }
                className="mt-2 w-full rounded-xl border border-zinc-300 bg-transparent p-3 dark:border-zinc-700"
              />
            </label>
          </div>
        </div>

        <NumberFlowGroup>
          <div className="lg:col-span-5 rounded-[28px] border border-white/80 dark:border-white/12 lg-backdrop-hero p-6 flex flex-col justify-between gap-4">
            <GlassCard className="p-5 space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-300">
                {locale === "zh" ? "回本所需月均消费" : "Monthly Spend to Break Even"}
              </p>
              <p className="text-4xl font-extrabold text-sky-700 dark:text-sky-400 tabular-nums">
                {breakEvenMonthly !== null ? (
                  <RollingNumber
                    value={Math.ceil(breakEvenMonthly)}
                    format={USD_WHOLE}
                  />
                ) : locale === "zh" ? (
                  "无法回本"
                ) : (
                  "Never"
                )}
              </p>
              {breakEvenAnnual === null && (
                <p className="text-xs">
                  {netMarginPct <= 0
                    ? locale === "zh"
                      ? "每笔返现不足以抵消费率。"
                      : "Rewards do not exceed transaction fees."
                    : locale === "zh"
                      ? "即使每月拿满返现，也无法覆盖费用。"
                      : "Even the maximum monthly reward cannot cover fees."}
                </p>
              )}
              {breakEvenAnnual !== null && (
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {locale === "zh" ? (
                    <>
                      年度累计需消费{" "}
                      <RollingNumber
                        value={Math.ceil(breakEvenAnnual)}
                        format={USD_WHOLE}
                      />
                    </>
                  ) : (
                    <>
                      <RollingNumber
                        value={Math.ceil(breakEvenAnnual)}
                        format={USD_WHOLE}
                      />{" "}
                      / year total
                    </>
                  )}
                </p>
              )}
            </GlassCard>

            <dl className="divide-y divide-slate-900/10 dark:divide-white/10 text-sm">
              <div className="flex justify-between py-2">
                <dt className="text-slate-600 dark:text-slate-400">
                  {locale === "zh" ? "首年固定成本" : "Year-1 Fixed Cost"}
                </dt>
                <dd className="font-mono font-semibold text-slate-950 dark:text-white tabular-nums">
                  <RollingNumber value={Math.round(fixedCost)} format={USD_WHOLE} />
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
                  <RollingNumber
                    value={Math.abs(netMarginPct)}
                    format={PCT_TWO}
                    prefix={netMarginPct >= 0 ? "+" : "-"}
                    suffix="%"
                  />
                </dd>
              </div>
            </dl>
          </div>
        </NumberFlowGroup>
      </div>

      <div className="rounded-[28px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0e1424] p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-950 dark:text-white">
          {locale === "zh"
            ? "点击一键载入常见收费卡参数"
            : "Load Real Card Fee Presets"}
        </h3>
        <div className="flex flex-wrap gap-2">
          {presets.map((c) => (
            <GlassButton
              key={c.slug}
              size="sm"
              material="clear"
              onClick={() => {
                setAnnualFee(c.annualFeeUsd + 12 * c.monthlyFeeUsd);
                setMonthlyCap(c.monthlyCapUsd?.toString() ?? "");
                setIssuanceFee(c.virtualIssuanceUsd);
                setCashbackPct(c.baseCashbackPct);
                setConvFeePct(c.cryptoConversionPct);
              }}
            >
              {c.name} (${c.annualFeeUsd + 12 * c.monthlyFeeUsd}/yr · {c.baseCashbackPct}%)
            </GlassButton>
          ))}
        </div>
      </div>
    </div>
  );
}
