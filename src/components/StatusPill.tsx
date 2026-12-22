import type {
  CardStatus,
  CnEligibility,
  Locale,
  MerchantSupport,
} from "@/types/card";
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
    unknown:
      "bg-zinc-100 text-zinc-600 ring-zinc-500/15 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {label}
    </span>
  );
}

export function CardStatusBadge({
  status,
  locale,
}: {
  status: CardStatus;
  locale: Locale;
}) {
  if (status === "active") return null;

  const map: Record<
    Exclude<CardStatus, "active">,
    { label: { en: string; zh: string }; cls: string }
  > = {
    waitlist: {
      label: { en: "Waitlist / Beta", zh: "新卡内测中" },
      cls: "bg-indigo-50 text-indigo-700 ring-indigo-600/20 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-400/30",
    },
    watchlist: {
      label: { en: "Watchlist", zh: "观察名单" },
      cls: "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/30",
    },
    discontinued: {
      label: { en: "Discontinued", zh: "已停发" },
      cls: "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/30",
    },
  };

  const item = map[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${item.cls}`}
    >
      {item.label[locale]}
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
