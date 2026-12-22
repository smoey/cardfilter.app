import type { CnEligibility, Locale, MerchantSupport } from "@/types/card";
import { UI_COPY } from "@/lib/i18n";

export function CnEligibilityBadge({
  status,
  locale,
}: {
  status: CnEligibility;
  locale: Locale;
}) {
  const label = UI_COPY[locale].cnBadge[status];
  const styles: Record<CnEligibility, string> = {
    supported:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/30",
    "passport-only":
      "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/30",
    restricted:
      "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/30",
    "not-supported":
      "bg-slate-100 text-slate-600 ring-slate-500/15 dark:bg-white/10 dark:text-slate-300 dark:ring-white/15",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {label}
    </span>
  );
}

export function MerchantStatusBadge({
  status,
  locale,
}: {
  status: MerchantSupport;
  locale: Locale;
}) {
  const label = UI_COPY[locale].merchantBadge[status];
  const styles: Record<MerchantSupport, string> = {
    verified:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/30",
    partial:
      "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/30",
    blocked:
      "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/30",
    untested:
      "bg-slate-100 text-slate-500 ring-slate-400/20 dark:bg-white/10 dark:text-slate-400 dark:ring-white/15",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {label}
    </span>
  );
}
