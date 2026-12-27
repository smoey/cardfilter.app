import { ShieldCheck } from "lucide-react";
import type { Locale } from "@/types/card";
import { SMS_GUIDE_OPTIONS } from "@/data/tools";

export function SmsVerifyTool({ locale }: { locale: Locale }) {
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
                <span
                  className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold text-white ${
                    isLow
                      ? "bg-emerald-600"
                      : isHigh
                        ? "bg-rose-600"
                        : "bg-amber-600"
                  }`}
                >
                  {isLow ? "Safe" : isHigh ? "Risk" : "Caution"}
                </span>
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
