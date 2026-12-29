"use client";

import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  GripVertical,
  Plus,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { Locale, MerchantSupport } from "@/types/card";
import type { CompareCardItem } from "@/lib/card-catalog";
import { UI_COPY, localePath } from "@/lib/i18n";
import { comparePath } from "@/lib/compare-path";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { getAffiliateLink } from "@/config/affiliates";
import { toast } from "@/components/liquid-glass/glass-toast";
import { AnimatedCopyButton } from "./AnimatedCopyButton";
import { CardVisual, type CardVisualData } from "./CardVisual";
import { CalculatorCard, CardPreview } from "./CalculatorCard";
import { CnEligibilityBadge, MerchantStatusBadge } from "./StatusPill";
import { SearchableCardPicker } from "./SearchableCardPicker";
import styles from "./CompareClient.module.css";

import { ReportImage } from "./ReportImage";
import { track } from "@/lib/events";

const DEFAULT_COMPARE_SLUGS = ["etherfi-cash", "redotpay", "kast-card"];

let catalogPromise: Promise<CompareCardItem[]> | null = null;
function loadCompareCatalog(): Promise<CompareCardItem[]> {
  if (!catalogPromise) {
    catalogPromise = fetch("/compare-index.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<CompareCardItem[]>;
      })
      .catch((err) => {
        catalogPromise = null;
        throw err;
      });
  }
  return catalogPromise;
}

interface CompareClientProps {
  initialCards: CompareCardItem[];
  requestedSlugs?: string[];
  locale: Locale;
  syncUrl?: boolean;
}

type Metric = {
  label: string;
  value: (card: CompareCardItem) => string | number | boolean | null;
  best?: "min" | "max";
  numeric?: (card: CompareCardItem) => number | null;
  render?: (card: CompareCardItem, isBest: boolean) => ReactNode;
};

function comparisonGroups(
  locale: Locale,
): { title: string; rows: Metric[] }[] {
  const { comparePage: t, card, filters } = UI_COPY[locale];
  const zh = locale === "zh";
  const money = (usd: number | null) =>
    usd === null ? "—" : usd === 0 ? card.free : `$${usd}`;
  const fee = (
    label: string,
    get: (c: CompareCardItem) => number | null,
  ): Metric => ({
    label,
    value: get,
    best: "min",
    numeric: get,
    render: (c, isBest) => (
      <span className={isBest ? styles.green : undefined}>{money(get(c))}</span>
    ),
  });
  const rate = (
    label: string,
    get: (c: CompareCardItem) => number,
  ): Metric => ({
    label,
    value: get,
    best: "min",
    numeric: get,
    render: (c, isBest) => (
      <span className={isBest || get(c) === 0 ? styles.green : undefined}>
        {get(c)}%
      </span>
    ),
  });
  const merchant = (
    label: string,
    get: (c: CompareCardItem) => MerchantSupport,
  ): Metric => ({
    label,
    value: get,
    render: (c) => <MerchantStatusBadge status={get(c)} locale={locale} />,
  });
  const wallet = (
    label: string,
    get: (c: CompareCardItem) => boolean | null,
  ): Metric => ({
    label,
    value: get,
    render: (c) =>
      get(c) == null ? (zh ? "待核验" : "Unknown") : get(c) ? (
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
          best: "max",
          numeric: (c) => c.rewards.baseCashbackPct,
          value: (c) =>
            [
              c.rewards.baseCashbackPct,
              c.rewards.maxCashbackPct,
              c.rewards.rewardToken,
            ].join("|"),
          render: ({ rewards }, isBest) => (
            <>
              <span className={isBest ? styles.green : undefined}>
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
          best: "max",
          numeric: (c) => c.monthlyVolumeUsd,
          value: (c) => c.monthlyVolumeUsd,
          render: (c, isBest) => {
            const vol = c.monthlyVolumeUsd;
            if (vol === null) return "—";
            const formatted =
              vol >= 1000000
                ? `$${(vol / 1000000).toFixed(1)}M`
                : `$${vol.toLocaleString("en-US")}`;
            return (
              <span className={isBest ? styles.green : undefined}>
                {formatted}
              </span>
            );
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

// Keep the catalog out of the JS bundle and the query out of the page cache key.
export function CompareFromQuery({
  defaultCards,
  locale,
}: {
  defaultCards: CompareCardItem[];
  locale: Locale;
}) {
  const query = useSearchParams().get("cards") ?? "";
  const slugs = query
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    <CompareClient
      key={query}
      initialCards={defaultCards}
      requestedSlugs={slugs}
      locale={locale}
      syncUrl
    />
  );
}

export function CompareClient({
  initialCards,
  requestedSlugs = [],
  locale,
  syncUrl = false,
}: CompareClientProps) {
  const zh = locale === "zh";
  const [catalog, setCatalog] = useState<CompareCardItem[]>(initialCards);
  const [catalogLoaded, setCatalogLoaded] = useState(false);

  const initialSlugList = useMemo(() => {
    const dedup = [...new Set(requestedSlugs)];
    if (dedup.length >= 2) return dedup.slice(0, 4);
    return initialCards.length >= 2
      ? initialCards.map((c) => c.slug)
      : DEFAULT_COMPARE_SLUGS;
  }, [requestedSlugs, initialCards]);

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(initialSlugList);
  const [editing, setEditing] = useState(false);
  const [diffOnly, setDiffOnly] = useState(false);
  const [preview, setPreview] = useState<CardVisualData | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  useEffect(() => {
    let active = true;
    loadCompareCatalog()
      .then((items) => {
        if (!active) return;
        setCatalog(items);
        setCatalogLoaded(true);
        const slugSet = new Set(items.map((c) => c.slug));
        setSelectedSlugs((prev) => {
          const valid = [...new Set(prev)].filter((s) => slugSet.has(s));
          return valid.length >= 2 ? valid.slice(0, 4) : DEFAULT_COMPARE_SLUGS;
        });
      })
      .catch(() => {
        if (active) setCatalogLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const cardMap = useMemo(
    () => new Map(catalog.map((c) => [c.slug, c])),
    [catalog],
  );

  const cards = useMemo(() => {
    const resolved = selectedSlugs
      .map((slug) => cardMap.get(slug))
      .filter((c): c is CompareCardItem => Boolean(c));
    return resolved.length >= 2 ? resolved : initialCards;
  }, [selectedSlugs, cardMap, initialCards]);

  const updateSelected = (next: string[]) => {
    track("compare_created");
    setSelectedSlugs(next);
    if (syncUrl && typeof window !== "undefined" && next.length >= 2) {
      const target = localePath(locale, `/compare?cards=${next.join(",")}`);
      window.history.replaceState(null, "", target);
    }
  };

  const groups = useMemo(
    () =>
      comparisonGroups(locale).map((group) => ({
        ...group,
        rows: group.rows.map((row) => {
          const different = new Set(cards.map(row.value)).size > 1;
          let bestVal: number | null = null;
          if (different && row.best && row.numeric) {
            const nums = cards
              .map((c) => row.numeric!(c))
              .filter((n): n is number => typeof n === "number");
            if (nums.length > 0) {
              bestVal =
                row.best === "min" ? Math.min(...nums) : Math.max(...nums);
            }
          }
          return { ...row, different, bestVal };
        }),
      })),
    [cards, locale],
  );

  const count = groups.reduce(
    (sum, g) => sum + g.rows.filter((r) => r.different).length,
    0,
  );

  const addSlot = () => {
    const candidate = catalog.find(
      (c) => c.status === "active" && !selectedSlugs.includes(c.slug),
    );
    if (candidate && selectedSlugs.length < 4) {
      updateSelected([...selectedSlugs, candidate.slug]);
    }
  };

  const getShareUrl = () => {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}${localePath(
      locale,
      comparePath(cards.map((c) => c.slug)),
    )}`;
  };

  const handleSlotDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const slugs = cards.map((c) => c.slug);
    const oldIndex = slugs.indexOf(String(active.id));
    const newIndex = slugs.indexOf(String(over.id));
    if (oldIndex === -1 || newIndex === -1) return;
    updateSelected(arrayMove(slugs, oldIndex, newIndex));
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
          className={`${editing ? "grid" : "hidden"} gap-2 pt-2 md:grid md:grid-cols-2 md:pt-0 lg:flex lg:flex-wrap lg:items-center`}
        >
          <DndContext
            id="compare-slots-dnd"
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleSlotDragEnd}
          >
            <SortableContext
              items={cards.map((c) => c.slug)}
              strategy={rectSortingStrategy}
            >
              {cards.map((card, idx) => (
                <SortableCompareSlot
                  key={card.slug}
                  card={card}
                  index={idx}
                  catalog={catalog}
                  catalogLoaded={catalogLoaded}
                  selectedSlugs={cards.map((c) => c.slug)}
                  canRemove={cards.length > 2}
                  locale={locale}
                  onSelect={(chosen) =>
                    updateSelected(
                      cards.map((c, i) => (i === idx ? chosen.slug : c.slug)),
                    )
                  }
                  onRemove={() =>
                    updateSelected(
                      cards
                        .map((c) => c.slug)
                        .filter((s) => s !== card.slug),
                    )
                  }
                />
              ))}
            </SortableContext>
          </DndContext>
          {cards.length < 4 && (
            <button
              type="button"
              onClick={addSlot}
              disabled={!catalogLoaded && catalog.length <= cards.length}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors"
            >
              <Plus size={16} />
              {zh ? "添加对比卡" : "Add Card"}
            </button>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-zinc-400/15 pt-3">
          <ReportImage
            locale={locale}
            title={zh ? "卡片对比" : "Card comparison"}
            subtitle={
              zh
                ? "基础返现与年费 · 不含其他成本"
                : "Base rewards and annual fees · Other costs excluded"
            }
            lines={cards.map((c) => ({
              name: c.name,
              metric: c.unverifiedFields?.includes("cashback")
                ? "—"
                : c.rewards.baseCashbackPct + "%",
              note: c.unverifiedFields?.includes("annualFee")
                ? "—"
                : "$" + c.fees.annualFeeUsd + (zh ? " 年费" : " annual fee"),
            }))}
          />
          <AnimatedCopyButton
            getText={getShareUrl}
            label={zh ? "分享对比" : "Share"}
            copiedLabel={zh ? "已复制" : "Copied"}
            onCopied={() => {
              track("report_shared");
              toast.success(
                zh ? "已复制对比分享链接" : "Comparison share link copied",
              );
            }}
            onFallback={(url) => toast.info(url)}
            className="h-11 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 lg:ml-auto"
          />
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
                <AnimatePresence initial={false}>
                  {rows.map((row) => (
                    <m.tr
                      key={row.label}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      className={styles.metric}
                    >
                      <th scope="row">{row.label}</th>
                      {cards.map((c, i) => {
                        const isBest =
                          row.bestVal !== null &&
                          row.numeric !== undefined &&
                          row.numeric(c) === row.bestVal;
                        return (
                          <td key={c.slug} data-slot={"ABCD"[i]}>
                            {row.render ? row.render(c, isBest) : row.value(c)}
                          </td>
                        );
                      })}
                    </m.tr>
                  ))}
                </AnimatePresence>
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
              {cards.map((c, i) => {
                const affiliate = getAffiliateLink(c.slug, c);
                const label = affiliate.isSearchFallback
                  ? zh
                    ? "搜索官网"
                    : "Find Official"
                  : UI_COPY[locale].card.apply;
                return (
                  <td key={c.slug} data-slot={"ABCD"[i]}>
                    <a
                      href={affiliate.url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      aria-label={`${label} · ${c.name}`}
                    >
                      {label}
                      <ArrowUpRight size={13} aria-hidden />
                    </a>
                  </td>
                );
              })}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function SortableCompareSlot({
  card,
  index,
  catalog,
  catalogLoaded,
  selectedSlugs,
  canRemove,
  locale,
  onSelect,
  onRemove,
}: {
  card: CompareCardItem;
  index: number;
  catalog: CompareCardItem[];
  catalogLoaded: boolean;
  selectedSlugs: string[];
  canRemove: boolean;
  locale: Locale;
  onSelect: (chosen: CompareCardItem) => void;
  onRemove: () => void;
}) {
  const zh = locale === "zh";
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.slug });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex min-w-0 items-center gap-1 lg:w-60 rounded-xl ${
        isDragging
          ? "relative z-30 bg-white dark:bg-zinc-900 shadow-lg ring-2 ring-emerald-500/45"
          : ""
      }`}
    >
      <button
        ref={setActivatorNodeRef}
        type="button"
        {...attributes}
        {...listeners}
        aria-label={
          zh
            ? `拖拽调整第 ${index + 1} 列（${card.name}）顺序`
            : `Drag to reorder column #${index + 1} (${card.name})`
        }
        title={zh ? "拖拽调整列顺序" : "Drag to reorder columns"}
        className="grid h-11 w-7 shrink-0 place-items-center rounded-xl text-zinc-400 hover:bg-zinc-500/10 hover:text-zinc-700 dark:hover:text-zinc-200 touch-none cursor-grab active:cursor-grabbing transition-colors"
      >
        <GripVertical size={15} aria-hidden />
      </button>
      <SearchableCardPicker
        options={catalog}
        selectedSlug={card.slug}
        selectedLabel={card.name}
        disabledSlugs={selectedSlugs}
        locale={locale}
        loading={!catalogLoaded}
        ariaLabel={zh ? `对比卡 #${index + 1}` : `Card #${index + 1}`}
        prefix={`#${index + 1}`}
        className="flex-1"
        onSelect={onSelect}
      />
      {canRemove && (
        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-xl bg-zinc-500/10 hover:bg-zinc-500/20 transition-colors"
          aria-label={`${zh ? "移除" : "Remove"} ${card.name}`}
          onClick={onRemove}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
