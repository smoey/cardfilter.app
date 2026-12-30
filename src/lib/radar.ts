import type { Locale } from "@/types/card";
import changes from "@/data/radar.json";
import { getCardBySlug } from "@/data/cards";

const fields: Record<string, [string, string]> = {
  status: ["Status", "状态"],
  network: ["Network", "卡组织"],
  stake: ["Required stake", "锁仓要求"],
  annual: ["Annual fee", "年费"],
  monthly: ["Monthly fee", "月费"],
  conversion: ["Conversion", "兑换费"],
  fx: ["Non-USD FX", "外汇费"],
  cashback: ["Base rewards", "基础返现"],
  cap: ["Monthly cap", "月上限"],
  cn: ["CN eligibility", "大陆申请条件"],
};
export function radar(locale: Locale) {
  const zh = locale === "zh";
  return changes.flatMap(({ date, slug, field, before, after }) => {
    const card = getCardBySlug(slug);
    if (!card) return [];
    const format = (v: string | number | null) =>
      v === null
        ? zh
          ? "未记录"
          : "Unlisted"
        : typeof v === "string"
          ? v
          : ["conversion", "fx", "cashback"].includes(field)
            ? v + "%"
            : "$" + v.toLocaleString("en-US");
    return [
      {
        date,
        slug,
        field,
        name: card.name,
        label: fields[field][zh ? 1 : 0],
        from: format(before),
        to: format(after),
      },
    ];
  });
}
