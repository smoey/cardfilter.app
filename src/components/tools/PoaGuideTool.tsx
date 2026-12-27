"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { Locale } from "@/types/card";
import { POA_DOCUMENTS } from "@/data/tools";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";

export function PoaGuideTool({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<"all" | "high" | "rejected">("all");
  const [checked, setChecked] = useState<number[]>([]);
  const checks =
    locale === "zh"
      ? [
          "发卡方接受这类证明文件",
          "文件签发日期在要求的有效期内",
          "姓名与申请资料一致",
          "完整住址与申请时填写的地址一致",
          "文件清晰完整，格式符合上传要求",
        ]
      : [
          "The issuer accepts this document type",
          "Issue date falls within the required period",
          "Name matches the application",
          "Full address matches the application",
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
          <h2 className="font-bold">
            {locale === "zh" ? "提交前自查" : "Before you submit"} ·{" "}
            {checked.length}/{checks.length}
          </h2>
          <button
            type="button"
            className="text-sm underline"
            onClick={() => setChecked([])}
          >
            {locale === "zh" ? "重置" : "Reset"}
          </button>
        </div>
        <progress
          aria-label={locale === "zh" ? "自查进度" : "Checklist progress"}
          className="block h-2 w-full accent-emerald-600"
          max={checks.length}
          value={checked.length}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {checks.map((item, i) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-3 text-sm"
            >
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-emerald-600"
                checked={checked.includes(i)}
                onChange={() =>
                  setChecked((old) =>
                    old.includes(i) ? old.filter((n) => n !== i) : [...old, i]
                  )
                }
              />
              {item}
            </label>
          ))}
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
