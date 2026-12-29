"use client";

import { useState } from "react";
import type { Locale } from "@/types/card";
import { GlassBadge } from "@/components/liquid-glass/glass-badge";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { NumberFlowGroup, RollingNumber } from "@/components/RollingNumber";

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

export function SpendFrictionTool({ locale }: { locale: Locale }) {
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

        <NumberFlowGroup>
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
                <RollingNumber
                  value={Math.abs(netFrictionPct)}
                  format={PCT_TWO}
                  prefix={netFrictionPct > 0 ? "-" : "+"}
                  suffix="%"
                />
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                {locale === "zh" ? "净差额：" : "Net delta: "}
                <strong>
                  <RollingNumber
                    value={Math.abs(netFrictionUsd)}
                    format={USD_CENTS}
                    prefix={netFrictionUsd >= 0 ? "-" : "+"}
                  />
                </strong>{" "}
                / <RollingNumber value={amount} format={USD_CENTS} />
              </p>
            </GlassCard>

            <dl className="divide-y divide-slate-900/10 dark:divide-white/10 text-sm">
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-600 dark:text-slate-400">
                  {locale === "zh" ? "总手续费 (含 FX/充值)" : "Gross Fees + FX"}
                </dt>
                <dd className="font-mono font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
                  <RollingNumber
                    value={grossFeeUsd}
                    format={USD_CENTS}
                    prefix="+"
                  />{" "}
                  (
                  <RollingNumber
                    value={grossFeePct}
                    format={PCT_TWO}
                    suffix="%"
                  />
                  )
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-600 dark:text-slate-400">
                  {locale === "zh" ? "预计返现抵扣" : "Cashback Offset"}
                </dt>
                <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  <RollingNumber
                    value={cashbackUsd}
                    format={USD_CENTS}
                    prefix="-"
                  />{" "}
                  (
                  <RollingNumber
                    value={cashbackPct}
                    format={PCT_TWO}
                    suffix="%"
                  />
                  )
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="font-semibold text-slate-900 dark:text-white">
                  {locale === "zh" ? "折算实际掏出" : "Effective Out-of-Pocket"}
                </dt>
                <dd className="font-mono text-base font-extrabold text-slate-950 dark:text-white tabular-nums">
                  <RollingNumber value={totalOutOfPocket} format={USD_CENTS} />
                </dd>
              </div>
            </dl>
          </div>
        </NumberFlowGroup>
      </div>
    </div>
  );
}
