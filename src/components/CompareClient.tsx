"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CRYPTO_CARDS as allCards } from "@/data/cards";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Plus,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { CryptoCard, Locale, MerchantSupport } from "@/types/card";
import { UI_COPY, localePath } from "@/lib/i18n";
import { getAffiliateLink } from "@/config/affiliates";
import { CardVisual } from "./CardVisual";
import { CalculatorCard, CardPreview } from "./CalculatorCard";
import { CnEligibilityBadge, MerchantStatusBadge } from "./StatusPill";
import styles from "./CompareClient.module.css";

interface CompareClientProps {
  initialSlugs: string[];
  locale: Locale;
}

type Metric = {
  label: string;
  value: (card: CryptoCard) => string | number | boolean | null;
  render?: (card: CryptoCard) => ReactNode;
};

function comparisonGroups(locale: Locale): { title: string; rows: Metric[] }[] {
  const { comparePage: t, card, filters } = UI_COPY[locale];
  const zh = locale === "zh";
  const money = (usd: number | null) =>
    usd === null ? "—" : usd === 0 ? card.free : `$${usd}`;
  const fee = (
    label: string,
    get: (c: CryptoCard) => number | null,
  ): Metric => ({
    label,
    value: get,
    render: (c) => money(get(c)),
  });
  const rate = (label: string, get: (c: CryptoCard) => number): Metric => ({
    label,
    value: get,
    render: (c) => (
      <span className={get(c) === 0 ? styles.green : undefined}>{get(c)}%</span>
    ),
  });
  const merchant = (
    label: string,
    get: (c: CryptoCard) => MerchantSupport,
  ): Metric => ({
    label,
    value: get,
    render: (c) => <MerchantStatusBadge status={get(c)} locale={locale} />,
  });
  const wallet = (label: string, get: (c: CryptoCard) => boolean): Metric => ({
    label,
    value: get,
    render: (c) =>
      get(c) ? (
        <span className={styles.green}>
          <Check size={16} className="inline" aria-hidden />
          <span className="sr-only">{zh ? "支持" : "Supported"}</span>
        </span>
      ) : (
        <span>
          —<span className="sr-only">{zh ? "不支持" : "Unsupported"}</span>
        </span>
      ),
  });

  return [
    {
      title: zh ? "费用与返现" : "Fees & rewards",
      rows: [
        fee(
          zh ? "虚拟卡开卡费" : "Virtual card issuance",
          (c) => c.fees.virtualIssuanceUsd,
        ),
        fee(
          zh ? "实体卡开卡费" : "Physical card issuance",
          (c) => c.fees.physicalIssuanceUsd,
        ),
        fee(t.rowAnnual, (c) => c.fees.annualFeeUsd),
        fee(zh ? "月费" : "Monthly fee", (c) => c.fees.monthlyFeeUsd),
        rate(t.rowConversion, (c) => c.fees.cryptoConversionPct),
        rate(t.rowFxNonUsd, (c) => c.fees.fxNonUsdPct),
        {
          label: t.rowCashback,
          value: (c) =>
            [
              c.rewards.baseCashbackPct,
              c.rewards.maxCashbackPct,
              c.rewards.rewardToken,
            ].join("|"),
          render: ({ rewards }) => (
            <>
              <span className={styles.green}>
                {rewards.baseCashbackPct}% / {rewards.maxCashbackPct}%
              </span>
              <small>{rewards.rewardToken}</small>
            </>
          ),
        },
        {
          label: t.rowCap,
          value: (c) => c.rewards.monthlyCapUsd,
          render: (c) =>
            c.rewards.monthlyCapUsd === null
              ? "∞"
              : `$${c.rewards.monthlyCapUsd}`,
        },
      ],
    },
    {
      title: zh ? "申请与托管" : "Eligibility & custody",
      rows: [
        {
          label: t.rowNetwork,
          value: (c) => c.network + c.cardType,
          render: (c) => (
            <>
              {c.network}
              <small>{c.cardType.toUpperCase()}</small>
            </>
          ),
        },
        {
          label: t.rowCustody,
          value: (c) =>
            c.custody === "self-custody"
              ? filters.selfCustody
              : c.custody === "hybrid"
                ? filters.hybrid
                : filters.custodial,
        },
        {
          label: t.rowCnKyc,
          value: (c) => c.eligibility.cnEligibility,
          render: (c) => (
            <CnEligibilityBadge
              status={c.eligibility.cnEligibility}
              locale={locale}
            />
          ),
        },
        {
          label: t.rowVolume,
          value: (c) => c.monthlyVolumeUsd,
          render: (c) => {
            const vol = c.monthlyVolumeUsd;
            if (vol === null) return "—";
            return vol >= 1000000
              ? `$${(vol / 1000000).toFixed(1)}M`
              : `$${vol.toLocaleString("en-US")}`;
          },
        },
      ],
    },
    {
      title: zh ? "支付与订阅" : "Payments & subscriptions",
      rows: [
        wallet("Apple Pay", (c) => c.wallets.applePay),
        wallet("Google Pay", (c) => c.wallets.googlePay),
        merchant(t.rowAlipay, (c) => c.wallets.alipayWechat),
        merchant(t.rowChatgpt, (c) => c.aiSaasMatrix.chatgpt),
        merchant(t.rowClaude, (c) => c.aiSaasMatrix.claude),
        merchant("Cursor / GitHub", (c) => c.aiSaasMatrix.cursorGithub),
        merchant("Cloudflare / Vercel", (c) => c.aiSaasMatrix.cloudflareVercel),
        merchant("X Premium", (c) => c.aiSaasMatrix.xPremium),
      ],
    },
  ];
}

// Keep the catalog in a reusable JS chunk and the query out of the page cache key.
export function CompareFromQuery({ locale }: { locale: Locale }) {
  const query = useSearchParams().get("cards") ?? "";
  const slugs = query.split(",").map(s => s.trim()).filter(Boolean);
  return <CompareClient key={query} initialSlugs={slugs} locale={locale} />;
}

export function CompareClient({
  initialSlugs,
  locale,
}: CompareClientProps) {
  const zh = locale === "zh";
  const [selectedSlugs, setSelectedSlugs] = useState(() => {
    const valid = [...new Set(initialSlugs)].filter((s) =>
      allCards.some((c) => c.slug === s),
    );
    return valid.length >= 2
      ? valid.slice(0, 4)
      : ["etherfi-cash", "redotpay", "kast-card"];
  });
  const [editing, setEditing] = useState(false);
  const [diffOnly, setDiffOnly] = useState(false);
  const [preview, setPreview] = useState<CryptoCard | null>(null);
  const cards = selectedSlugs
    .map((slug) => allCards.find((c) => c.slug === slug)!)
    .filter(Boolean);
  const groups = comparisonGroups(locale).map((group) => ({
    ...group,
    rows: group.rows.map((row) => ({
      ...row,
      different: new Set(cards.map(row.value)).size > 1,
    })),
  }));
  const count = groups.reduce(
    (sum, g) => sum + g.rows.filter((r) => r.different).length,
    0,
  );

  const addSlot = () => {
    const candidate = allCards.find((c) => !selectedSlugs.includes(c.slug));
    if (candidate && selectedSlugs.length < 4)
      setSelectedSlugs([...selectedSlugs, candidate.slug]);
  };

  return (
    <div
      className={styles.comparison}
      data-count={cards.length}
      style={{ "--cards": cards.length } as CSSProperties}
    >
      {preview && (
        <CardPreview
          card={preview}
          locale={locale}
          onClose={() => setPreview(null)}
        />
      )}
      <div className="surface-card rounded-2xl p-3 md:p-4">
        <button
          type="button"
          aria-expanded={editing}
          aria-controls="compare-pickers"
          onClick={() => setEditing(!editing)}
          className="flex min-h-10 w-full items-center justify-between text-sm font-semibold md:hidden"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal size={16} />
            {UI_COPY[locale].comparePage.addCard}
          </span>
          <ChevronDown size={16} className={editing ? "rotate-180" : ""} />
        </button>
        <div
          id="compare-pickers"
          className={`${editing ? "grid" : "hidden"} gap-2 pt-2 md:grid md:grid-cols-2 md:pt-0 lg:flex lg:flex-wrap`}
        >
          {selectedSlugs.map((slug, idx) => (
            <div
              key={idx}
              className="flex min-w-0 items-center gap-1.5 lg:w-52"
            >
              <select
                aria-label={zh ? `对比卡 #${idx + 1}` : `Card #${idx + 1}`}
                value={slug}
                onChange={(e) =>
                  setSelectedSlugs(
                    selectedSlugs.map((s, i) =>
                      i === idx ? e.target.value : s,
                    ),
                  )
                }
                className="h-11 min-w-0 flex-1 truncate rounded-xl border border-zinc-200 bg-zinc-50 px-2 text-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                {allCards.map((c) => (
                  <option
                    key={c.slug}
                    value={c.slug}
                    disabled={slug !== c.slug && selectedSlugs.includes(c.slug)}
                  >
                    {c.name}
                  </option>
                ))}
              </select>
              {selectedSlugs.length > 2 && (
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-xl bg-zinc-500/10"
                  aria-label={`${zh ? "移除" : "Remove"} ${cards[idx].name}`}
                  onClick={() =>
                    setSelectedSlugs(selectedSlugs.filter((s) => s !== slug))
                  }
                >
                  <X size={16} />
                </button>
              )}
            </div>
          ))}
          {selectedSlugs.length < 4 && (
            <button
              type="button"
              onClick={addSlot}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              <Plus size={16} />
              {zh ? "添加对比卡" : "Add Card"}
            </button>
          )}
        </div>
      </div>

      <div className={styles.panel}>
        <table className={styles.matrix}>
          <caption className="sr-only">
            {UI_COPY[locale].comparePage.title}
          </caption>
          <thead>
            <tr className={styles.toolbar}>
              <td colSpan={cards.length + 1}>
                <div className="flex items-center justify-between gap-2">
                  <span aria-live="polite">
                    {zh ? `${count} 项差异` : `${count} differences`}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={diffOnly}
                    onClick={() => setDiffOnly(!diffOnly)}
                    className={styles.toggle}
                  >
                    {zh ? "只看差异" : "Differences only"}
                    <span aria-hidden />
                  </button>
                </div>
              </td>
            </tr>
            <tr className={styles.names}>
              <th scope="col" className={styles.dimension}>
                {zh ? "对比维度" : "Features"}
              </th>
              {cards.map((c, i) => (
                <th scope="col" key={c.slug} data-slot={"ABCD"[i]}>
                  <div className="flex flex-col items-center gap-2">
                    <div className="hidden w-full max-w-48 md:block">
                      <Link href={localePath(locale, `/cards/${c.slug}`)}>
                        <CardVisual card={c} compact />
                      </Link>
                    </div>
                    <div className="flex md:hidden">
                      <CalculatorCard
                        card={c}
                        locale={locale}
                        onPreview={setPreview}
                      />
                    </div>
                    <Link
                      title={c.name}
                      className={styles.name}
                      href={localePath(locale, `/cards/${c.slug}`)}
                    >
                      {c.name}
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => {
            const rows = group.rows.filter((row) => !diffOnly || row.different);
            if (!rows.length) return null;
            return (
              <tbody key={group.title}>
                <tr className={styles.group}>
                  <th scope="rowgroup" colSpan={cards.length + 1}>
                    {group.title}
                  </th>
                </tr>
                {rows.map((row) => (
                  <tr className={styles.metric} key={row.label}>
                    <th scope="row">{row.label}</th>
                    {cards.map((c, i) => (
                      <td key={c.slug} data-slot={"ABCD"[i]}>
                        {row.render ? row.render(c) : row.value(c)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            );
          })}
          {diffOnly && !count && (
            <tbody>
              <tr>
                <td
                  colSpan={cards.length + 1}
                  className="block p-5 text-center md:table-cell"
                >
                  {zh ? "当前对比指标均相同" : "All compared values match."}
                </td>
              </tr>
            </tbody>
          )}
          <tfoot>
            <tr className={styles.apply}>
              <th scope="row" className={styles.dimension}>
                {zh ? "申请入口" : "Application"}
              </th>
              {cards.map((c, i) => (
                <td key={c.slug} data-slot={"ABCD"[i]}>
                  <a
                    href={getAffiliateLink(c.slug, c).url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    aria-label={`${UI_COPY[locale].card.apply} · ${c.name}`}
                  >
                    {UI_COPY[locale].card.apply}
                    <ArrowUpRight size={13} aria-hidden />
                  </a>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
