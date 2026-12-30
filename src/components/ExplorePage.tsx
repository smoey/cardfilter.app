import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLocale, localePath } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { listings, topics, sections, type Section } from "@/lib/explore";
import { catalogs } from "@/lib/catalog-server";
import { JsonLd } from "./JsonLd";
import { Explorer } from "./Explorer";

export type ExploreProps = {
  params: Promise<{ locale: string; topic?: string }>;
};
export function topicParams(section: Section) {
  return Object.keys(topics[section]).map((topic) => ({ topic }));
}
function content(section: Section, locale: string, topic?: string) {
  if (
    !isValidLocale(locale) ||
    (topic && !Object.hasOwn(topics[section], topic))
  )
    notFound();
  const zh = locale === "zh",
    lang = zh ? 1 : 0;
  const name = sections[section][lang];
  const title = topic ? topics[section][topic][lang] : name;
  const description =
    section === "merchants"
      ? zh
        ? "查看活跃卡片的支付记录。组合标签仅提供合并状态，支付结果可能因卡段和地区而异。"
        : "Check active cards. Paired services share one catalog status. Results can vary by BIN and location."
      : section === "countries"
        ? zh
          ? "按活跃卡片的地区记录查询。大区覆盖不表示每个国家都能申请，请核对居住和证件要求。"
          : "Browse recorded regional coverage for active cards. Check local residence and document rules with each issuer."
        : zh
          ? "每月美元消费 $1,200，非美元折合 $500。按首年净收益排序，最低费用榜按总费用排序。排除已知锁仓、失效及费用或返现标为待核验的记录。"
          : "Based on $1,200 USD plus $500 equivalent in other currencies per month. Ranked by first-year net or lowest total fees. Excludes inactive cards, flagged fee or reward gaps and known required stakes.";
  return { locale, lang, name, title, description, zh };
}
export async function exploreMetadata(
  section: Section,
  { params }: ExploreProps,
) {
  const { locale, topic } = await params;
  const info = content(section, locale, topic);
  const ogParams = new URLSearchParams({
    type: "explore",
    section,
    ...(topic ? { slug: topic } : {}),
  });
  return buildPageMetadata({
    locale: info.locale,
    path: "/" + section + (topic ? "/" + topic : ""),
    title: topic ? info.title + " · " + info.name : info.title,
    description: info.description,
    ogImage: `/api/og?${ogParams.toString()}`,
  });
}
export async function explorePage(section: Section, { params }: ExploreProps) {
  const args = await params;
  const { locale, lang, name, title, description, zh } = content(
    section,
    args.locale,
    args.topic,
  );
  const topic = args.topic;
  const catalog = catalogs[locale];
  const allRows = topic ? listings(catalog.cards, section, topic) : [];
  const topRows = allRows.slice(0, 20);
  const verifiedRows = allRows.filter((r) => r.status === "verified");
  const topNames = (verifiedRows.length ? verifiedRows : allRows)
    .slice(0, 5)
    .map((r) => r.name);

  const pagePath = "/" + section + (topic ? "/" + topic : "");
  const breadcrumb = buildBreadcrumbSchema([
    { name: zh ? "首页" : "Home", url: localePath(locale, "/") },
    { name, url: localePath(locale, "/" + section) },
    ...(topic ? [{ name: title, url: localePath(locale, pagePath) }] : []),
  ]);

  const listSchema = buildItemListSchema({
    name: topic ? `${title} — ${name}` : name,
    description,
    url: localePath(locale, pagePath),
    items: topic
      ? topRows.slice(0, 10).map((r) => ({
          name: r.name,
          url: localePath(locale, `/cards/${r.slug}`),
        }))
      : Object.entries(topics[section]).map(([key, label]) => ({
          name: label[lang],
          url: localePath(locale, `/${section}/${key}`),
        })),
  });

  const faqs = topic
    ? zh
      ? [
          {
            q:
              section === "rankings"
                ? `「${title}」榜单目前排名前列的卡片有哪些？`
                : section === "merchants"
                  ? `哪些活跃卡片记录支持 ${title}？`
                  : `哪些活跃卡片覆盖「${title}」？`,
            a:
              section === "rankings"
                ? `按每月 $1,200 美元 + $500 非美元消费基准测算，当前符合条件的前列卡片包括 ${topNames.join("、")} 等（共 ${allRows.length} 张可测算活跃卡）。`
                : `在 CardFilter 活跃目录中，目前共有 ${verifiedRows.length} 张卡片明确记录支持「${title}」，例如 ${topNames.join("、")} 等。具体扣费或申请结果仍以发卡方最新政策与卡段为准。`,
          },
          {
            q: `「${title}」页面的筛选与排序口径是什么？`,
            a: description,
          },
        ]
      : [
          {
            q:
              section === "rankings"
                ? `Which cards lead the ${title} ranking right now?`
                : section === "merchants"
                  ? `Which active crypto cards are recorded as supporting ${title}?`
                  : `Which active crypto cards cover ${title}?`,
            a:
              section === "rankings"
                ? `Under the $1,200 USD + $500 non-USD monthly benchmark, current leading cards include ${topNames.join(", ")} (out of ${allRows.length} eligible active cards).`
                : `CardFilter currently lists ${verifiedRows.length} active cards with recorded support for ${title}, including ${topNames.join(", ")}. Final eligibility or authorization can still vary by issuer policy, BIN, and location.`,
          },
          {
            q: `How are cards evaluated on the ${title} page?`,
            a: description,
          },
        ]
    : [];

  const schemas = [
    breadcrumb,
    listSchema,
    ...(faqs.length ? [buildFaqSchema(faqs)] : []),
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-6">
      <JsonLd data={schemas} />
      <header className="space-y-3 rounded-3xl lg-backdrop-hero p-6">
        {topic && (
          <Link href={localePath(locale, "/" + section)} className="text-sm">
            ← {name}
          </Link>
        )}
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="aeo-tldr max-w-2xl text-sm leading-6">{description}</p>
        <Link
          className="inline-block text-sm font-semibold text-emerald-700 dark:text-emerald-300"
          href={localePath(locale, "/match")}
        >
          {zh ? "按我的条件选卡" : "Find my card"} →
        </Link>
      </header>
      <nav
        className={topic ? "flex flex-wrap gap-2" : "grid gap-3 sm:grid-cols-2"}
      >
        {Object.entries(topics[section]).map(([key, label]) => (
          <Link
            key={key}
            aria-current={key === topic ? "page" : undefined}
            className={
              (topic
                ? "rounded-full px-3 py-2 text-xs"
                : "rounded-2xl p-6 text-lg") +
              " surface-card font-semibold hover:underline aria-[current=page]:text-emerald-600 dark:aria-[current=page]:text-emerald-300"
            }
            href={localePath(locale, "/" + section + "/" + key)}
          >
            {label[lang]}
            {!topic && " ↗"}
          </Link>
        ))}
      </nav>
      {topic && (
        <Explorer
          key={topic}
          locale={locale}
          section={section}
          topic={topic}
          url={catalog.url}
          initial={topRows}
        />
      )}
      {faqs.length > 0 && (
        <section className="rounded-2xl surface-card p-5 space-y-3">
          <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
            {zh ? `${title} 常见说明` : `${title} FAQ & Methodology`}
          </h2>
          <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80">
            {faqs.map((item) => (
              <div key={item.q} className="py-3 first:pt-0 last:pb-0">
                <h3 className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.q}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
