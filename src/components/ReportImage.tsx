"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import type { Locale } from "@/types/card";
import { track } from "@/lib/events";

type Line = { name: string; metric: string; note: string };
export function ReportImage({
  locale,
  lines,
  title,
  subtitle,
}: {
  locale: Locale;
  lines: Line[];
  title: string;
  subtitle: string;
}) {
  const [failed, setFailed] = useState(false);
  const zh = locale === "zh";
  const save = async () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1440;
      const ctx = canvas.getContext("2d")!;
      const bg = ctx.createLinearGradient(0, 0, 900, 1300);
      bg.addColorStop(0, "#103b34");
      bg.addColorStop(0.52, "#0b161a");
      bg.addColorStop(1, "#0b1015");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1440);
      const text = (
        s: string,
        x: number,
        y: number,
        size: number,
        color = "#f4fffa",
        width = 930,
      ) => {
        ctx.fillStyle = color;
        ctx.font = "600 " + size + "px system-ui, sans-serif";
        ctx.fillText(s, x, y, width);
      };
      const mint = "#65f8ca";
      text("CardFilter", 72, 112, 48, mint);
      text(new Date().toISOString().slice(0, 10), 785, 110, 30, "#b4cbc8");
      text(title, 72, 242, 67);
      text(subtitle, 72, 312, 31, "#b4cbc8");
      lines.slice(0, 4).forEach(({ name, metric, note }, i) => {
        const y = 382 + i * 214;
        ctx.fillStyle = i === 0 ? "#17423b" : "#19272d";
        ctx.beginPath();
        ctx.roundRect(64, y, 952, 194, 28);
        ctx.fill();
        text(String(i + 1).padStart(2, "0"), 100, y + 64, 32, mint);
        text(name, 174, y + 64, 39, "white", 784);
        text(metric, 174, y + 139, 43, mint, 350);
        text(note, 556, y + 135, 27, "#c0d6d2", 424);
      });
      text(
        zh
          ? "目录估算，仅供比较。申请前请核实发卡方条款。"
          : "Catalog estimates only. Check eligibility and issuer terms.",
        72,
        1300,
        29,
        "#b4cbc8",
      );
      text("cardfilter.app", 72, 1384, 38, mint);
      const blob = await new Promise<Blob | null>((done) =>
        canvas.toBlob(done, "image/png"),
      );
      if (!blob) throw new Error();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "CardFilter.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      setFailed(false);
      track("report_saved");
    } catch {
      setFailed(true);
    }
  };
  return (
    <button
      type="button"
      onClick={save}
      disabled={!lines.length}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-zinc-400/30 px-4 text-sm font-semibold hover:bg-emerald-500/10"
    >
      <Download size={16} />
      {failed
        ? zh
          ? "下载失败，重试"
          : "Retry download"
        : zh
          ? "保存海报"
          : "Save PNG"}
    </button>
  );
}
