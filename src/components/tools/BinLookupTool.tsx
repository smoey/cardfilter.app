"use client";

import { useMemo, useState } from "react";
import { CreditCard, Info } from "lucide-react";
import type { Locale } from "@/types/card";
import { BIN_SAMPLE_DB } from "@/data/tools";
import { GlassBadge } from "@/components/liquid-glass/glass-badge";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassInput } from "@/components/liquid-glass/glass-input";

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

export function BinLookupTool({ locale }: { locale: Locale }) {
  const [binQuery, setBinQuery] = useState("");
  const cleanDigits = binQuery.replace(/\D/g, "").slice(0, 8);

  const exactMatch = useMemo(() => {
    if (cleanDigits.length < 6) return null;
    return BIN_SAMPLE_DB.find((b) => cleanDigits.startsWith(b.prefix)) ?? null;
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

      {cleanDigits.length > 0 && cleanDigits.length < 6 && (
        <p role="status" className="text-sm">
          {locale === "zh"
            ? "至少输入 6 位才能匹配样本。"
            : "Enter at least 6 digits to match a sample."}
        </p>
      )}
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
