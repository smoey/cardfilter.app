import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLocale, localePath } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { listings, topics, sections, type Section } from "@/lib/explore";
import { catalogs } from "@/lib/catalog-server";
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
  return buildPageMetadata({
    locale: info.locale,
    path: "/" + section + (topic ? "/" + topic : ""),
    title: topic ? info.title + " · " + info.name : info.title,
    description: info.description,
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
  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-6">
      <header className="space-y-3 rounded-3xl lg-backdrop-hero p-6">
        {topic && (
          <Link href={localePath(locale, "/" + section)} className="text-sm">
            ← {name}
          </Link>
        )}
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="max-w-2xl text-sm leading-6">{description}</p>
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
          initial={listings(catalog.cards, section, topic).slice(0, 20)}
        />
      )}
    </div>
  );
}
