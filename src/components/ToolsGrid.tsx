import Link from "next/link";
import { localePath } from "@/lib/i18n";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/types/card";
import { TOOLS_CATALOG, type ToolMeta } from "@/data/tools";
import {
  IconBinLookup,
  IconBreakeven,
  IconCompare,
  IconDepositCalc,
  IconNetCashback,
  IconNoKyc,
  IconOverseasSim,
  IconProofOfAddress,
  IconSmsVerify,
  IconSpendLoss,
} from "@/components/icons/CardFilterIcons";

const ICON_MAP = {
  calculator: IconSpendLoss,
  coins: IconNetCashback,
  wallet: IconDepositCalc,
  trending: IconBreakeven,
  card: IconBinLookup,
  compare: IconCompare,
  shield: IconNoKyc,
  file: IconProofOfAddress,
  send: IconOverseasSim,
  message: IconSmsVerify,
} satisfies Record<ToolMeta["icon"], typeof IconSpendLoss>;

interface ToolsGridProps {
  locale: Locale;
  showHeader?: boolean;
  showAllLink?: boolean;
}

export function ToolsGrid({
  locale,
  showHeader = true,
  showAllLink = true,
}: ToolsGridProps) {
  return (
    <section className="space-y-3">
      {showHeader && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5 min-w-0">
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {locale === "zh" ? "实用工具" : "Practical Tools"}
            </h2>
            <span className="hidden sm:inline text-xs text-zinc-500 dark:text-zinc-400">
              {locale === "zh"
                ? "费率测算、BIN 查询与 KYC 辅助"
                : "Fee math, BIN lookup & KYC utilities"}
            </span>
          </div>
          {showAllLink && (
            <Link
              href={`${localePath(locale, "/tools")}`}
              className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <span>{locale === "zh" ? "全部工具" : "All Tools"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      )}

      {/* Compact 2-col mobile / 5-col desktop tool launcher grid */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {TOOLS_CATALOG.map((tool) => {
          const Icon = ICON_MAP[tool.icon];
          const href = tool.href(locale);

          return (
            <Link
              key={tool.id}
              href={href}
              className="group flex min-w-0 flex-col justify-between gap-2 rounded-xl surface-card-interactive p-3 active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 group-hover:bg-emerald-500/15 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  <Icon className="h-4 w-4" />
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300 dark:text-zinc-600 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors" />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-[13px] font-semibold text-zinc-950 dark:text-zinc-50">
                  {tool.title[locale]}
                </h3>
                <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400 line-clamp-1">
                  {tool.description[locale]}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
