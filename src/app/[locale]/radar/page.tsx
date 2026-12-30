import { notFound } from "next/navigation";
import { isValidLocale, localePath } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildDataFeedSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { radar } from "@/lib/radar";
import { JsonLd } from "@/components/JsonLd";
import { RadarFeed } from "@/components/RadarFeed";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildPageMetadata({
    locale,
    path: "/radar",
    title: locale === "zh" ? "卡片动态" : "Card radar",
    description:
      locale === "zh"
        ? "查看卡片目录前后两版的字段变化。"
        : "Review changes between editions of the card catalog.",
  });
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const zh = locale === "zh";
  const entries = radar(locale);
  const breadcrumb = buildBreadcrumbSchema([
    { name: zh ? "首页" : "Home", url: localePath(locale, "/") },
    { name: zh ? "卡片动态" : "Card radar", url: localePath(locale, "/radar") },
  ]);
  const feedSchema = buildDataFeedSchema(locale, entries);
  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-8">
      <JsonLd data={[breadcrumb, feedSchema]} />
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">
          {zh ? "卡片动态" : "Card radar"}
        </h1>
        <a
          className="rounded-full border border-zinc-400/30 px-4 py-2 text-sm"
          href={"/radar-" + locale + ".xml"}
        >
          RSS ↗
        </a>
      </div>
      <p className="text-sm leading-6 text-zinc-500 dark:text-zinc-400">
        {zh
          ? "显示最近 300 条目录变更，包含资料补录及纠错。日期是目录记录时间，并非发卡方政策生效日。"
          : "Up to 300 catalog edits, including corrections and newly documented terms. Dates identify record changes, not policy effective dates."}
      </p>
      <RadarFeed locale={locale} entries={entries} />
    </div>
  );
}
