"use client";

import { useMemo, useState } from "react";
import { Search, Smartphone } from "lucide-react";
import type { Locale } from "@/types/card";
import { OVERSEAS_SIMS } from "@/data/tools";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";

export function OverseasSimTool({ locale }: { locale: Locale }) {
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
        const text =
          `${s.carrier} ${s.country.en} ${s.country.zh} ${s.bestFor.en} ${s.bestFor.zh}`.toLowerCase();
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
