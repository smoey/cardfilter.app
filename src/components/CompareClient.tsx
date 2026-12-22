"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, X } from "lucide-react";
import type { CryptoCard, Locale } from "@/types/card";
import { UI_COPY, localePath } from "@/lib/i18n";
import { getAffiliateLink } from "@/config/affiliates";
import { CardVisual } from "./CardVisual";
import { CnEligibilityBadge, MerchantStatusBadge } from "./StatusPill";
import { GlassButton } from "@/components/liquid-glass";
import { GlassSelect } from "@/components/liquid-glass/glass-select";

interface CompareClientProps {
  allCards: CryptoCard[];
  initialSlugs: string[];
  locale: Locale;
}

export function CompareClient({
  allCards,
  initialSlugs,
  locale,
}: CompareClientProps) {
  const t = UI_COPY[locale].comparePage;
  const cardT = UI_COPY[locale].card;
  const filterT = UI_COPY[locale].filters;

  const validInitial = initialSlugs.filter((s) =>
    allCards.some((c) => c.slug === s)
  );
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(
    validInitial.length >= 2
      ? validInitial.slice(0, 4)
      : ["etherfi-cash", "redotpay", "kast-card"]
  );

  const cardOptions = useMemo(
    () => allCards.map((c) => ({ value: c.slug, label: c.name })),
    [allCards]
  );

  const selectedCards = selectedSlugs
    .map((slug) => allCards.find((c) => c.slug === slug))
    .filter((c): c is CryptoCard => Boolean(c));

  const swapCard = (index: number, newSlug: string | null) => {
    if (!newSlug) return;
    setSelectedSlugs((prev) => {
      const next = [...prev];
      next[index] = newSlug;
      return next;
    });
  };

  const addSlot = () => {
    if (selectedSlugs.length >= 4) return;
    const candidate = allCards.find((c) => !selectedSlugs.includes(c.slug));
    if (candidate) setSelectedSlugs((prev) => [...prev, candidate.slug]);
  };

  const removeSlot = (index: number) => {
    if (selectedSlugs.length <= 2) return;
    setSelectedSlugs((prev) => prev.filter((_, i) => i !== index));
  };

  const formatVolume = (vol: number | null) => {
    if (!vol) return "—";
    if (vol >= 1_000_000) return `$${(vol / 1_000_000).toFixed(1)}M/mo`;
    return `$${vol.toLocaleString()}/mo`;
  };

  return (
    <div className="space-y-6">
      {/* Crisp Selector Bar (zero overflow on 360px phones) */}
      <div className="rounded-2xl surface-card p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-end gap-2.5">
          {selectedSlugs.map((slug, idx) => (
            <div key={`${slug}-${idx}`} className="flex items-center gap-1.5 min-w-0 lg:w-52">
              <select
                aria-label={
                  locale === "zh" ? `对比卡 #${idx + 1}` : `Card #${idx + 1}`
                }
                value={slug}
                onChange={(e) => swapCard(idx, e.target.value)}
                className="h-9 flex-1 min-w-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 dark:focus:border-zinc-600 focus:outline-none truncate"
              >
                {cardOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {selectedSlugs.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeSlot(idx)}
                  aria-label={locale === "zh" ? "移除对比卡" : "Remove card"}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}

          {selectedSlugs.length < 4 && (
            <button
              type="button"
              onClick={addSlot}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-3.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-[background-color,transform] duration-150 active:scale-[0.97]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{locale === "en" ? "Add Card" : "添加对比卡"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile horizontal swipe hint */}
      <p className="sm:hidden text-center text-xs font-medium text-slate-500 dark:text-slate-400">
        {locale === "zh"
          ? "← 左右滑动表格对比全部卡片 →"
          : "← Swipe horizontally to compare cards →"}
      </p>

      {/* Comparison Matrix (elevated panel with sticky first column on mobile) */}
      <div className="overflow-hidden rounded-[24px] surface-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#12192b]">
                <th className="sticky left-0 z-10 w-36 sm:w-48 bg-slate-50/95 dark:bg-[#12192b] p-3.5 sm:p-4 align-bottom text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 shadow-[1px_0_0_rgba(15,23,42,0.06)] dark:shadow-[1px_0_0_rgba(255,255,255,0.08)]">
                  {locale === "en" ? "Audit Dimension" : "对比维度"}
                </th>
                {selectedCards.map((card) => {
                  const affiliate = getAffiliateLink(card.slug);
                  return (
                    <th key={card.slug} className="p-4 align-top">
                      <div className="max-w-[210px] space-y-3">
                        <Link href={`${localePath(locale, `/cards/${card.slug}`)}`}>
                          <CardVisual card={card} compact />
                        </Link>
                        <div>
                          <Link
                            href={`${localePath(locale, `/cards/${card.slug}`)}`}
                            className="text-sm font-bold text-slate-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
                          >
                            {card.name}
                          </Link>
                          <p className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                            {card.issuer}
                          </p>
                        </div>
                        <GlassButton
                          asChild
                          size="sm"
                          material="tinted"
                          icon={<ArrowUpRight />}
                          className="w-full bg-slate-950 text-white dark:bg-indigo-500 dark:text-white"
                        >
                          <a
                            href={affiliate.url}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                          >
                            {cardT.apply}
                          </a>
                        </GlassButton>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowNetwork}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className="p-4 font-semibold text-slate-900 dark:text-slate-100"
                  >
                    {c.network} · {c.cardType.toUpperCase()}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowCustody}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className="p-4 text-slate-800 dark:text-slate-200"
                  >
                    {c.custody === "self-custody"
                      ? filterT.selfCustody
                      : c.custody === "hybrid"
                        ? filterT.hybrid
                        : filterT.custodial}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowIssuance}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className="p-4 font-mono tabular-nums text-slate-900 dark:text-slate-100"
                  >
                    {c.fees.virtualIssuanceUsd === 0
                      ? cardT.free
                      : `$${c.fees.virtualIssuanceUsd}`}{" "}
                    /{" "}
                    {c.fees.physicalIssuanceUsd === null
                      ? "—"
                      : c.fees.physicalIssuanceUsd === 0
                        ? cardT.free
                        : `$${c.fees.physicalIssuanceUsd}`}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowAnnual}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className="p-4 font-mono tabular-nums text-slate-900 dark:text-slate-100"
                  >
                    {c.fees.annualFeeUsd === 0
                      ? cardT.free
                      : `$${c.fees.annualFeeUsd}/yr`}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowConversion}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className={`p-4 font-mono font-semibold tabular-nums ${
                      c.fees.cryptoConversionPct === 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {c.fees.cryptoConversionPct}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowFxNonUsd}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className={`p-4 font-mono font-semibold tabular-nums ${
                      c.fees.fxNonUsdPct === 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {c.fees.fxNonUsdPct}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowCashback}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className="p-4 font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums"
                  >
                    {c.rewards.baseCashbackPct}% / {c.rewards.maxCashbackPct}%{" "}
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      ({c.rewards.rewardToken})
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowCap}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className="p-4 font-mono tabular-nums text-slate-800 dark:text-slate-200"
                  >
                    {c.rewards.monthlyCapUsd === null
                      ? "∞"
                      : `$${c.rewards.monthlyCapUsd}/mo`}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowCnKyc}
                </td>
                {selectedCards.map((c) => (
                  <td key={c.slug} className="p-4">
                    <CnEligibilityBadge
                      status={c.eligibility.cnEligibility}
                      locale={locale}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowWallets}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className="p-4 text-xs text-slate-700 dark:text-slate-300"
                  >
                    Apple Pay: {c.wallets.applePay ? "✓" : "—"} · Google Pay:{" "}
                    {c.wallets.googlePay ? "✓" : "—"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowAlipay}
                </td>
                {selectedCards.map((c) => (
                  <td key={c.slug} className="p-4">
                    <MerchantStatusBadge
                      status={c.wallets.alipayWechat}
                      locale={locale}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowChatgpt}
                </td>
                {selectedCards.map((c) => (
                  <td key={c.slug} className="p-4">
                    <MerchantStatusBadge
                      status={c.aiSaasMatrix.chatgpt}
                      locale={locale}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowClaude}
                </td>
                {selectedCards.map((c) => (
                  <td key={c.slug} className="p-4">
                    <MerchantStatusBadge
                      status={c.aiSaasMatrix.claude}
                      locale={locale}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowDev}
                </td>
                {selectedCards.map((c) => (
                  <td key={c.slug} className="p-4">
                    <MerchantStatusBadge
                      status={c.aiSaasMatrix.cursorGithub}
                      locale={locale}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500 dark:text-slate-400">
                  {t.rowVolume}
                </td>
                {selectedCards.map((c) => (
                  <td
                    key={c.slug}
                    className="p-4 font-mono tabular-nums text-slate-700 dark:text-slate-300"
                  >
                    {formatVolume(c.monthlyVolumeUsd)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
