"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/config/site";
import type { Locale } from "@/types/card";

export function PaymentFeedback({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const zh = locale === "zh";
  const [service, setService] = useState("ChatGPT");
  const [status, setStatus] = useState("");
  const subject = `[Payment report] ${slug} / ${service} / ${status}`;
  const body = [
    subject,
    "",
    zh ? "地区（可选）及月份：" : "Region (optional) and month:",
    zh
      ? "请勿填写姓名、卡号、交易截图或身份资料。"
      : "Omit personal details, payment credentials and screenshots.",
  ].join("\n");
  return (
    <details className="rounded-2xl surface-card p-4 text-sm">
      <summary className="cursor-pointer font-semibold">
        {zh ? "反馈支付体验" : "Report a payment experience"}
      </summary>
      <p className="my-3 text-xs text-zinc-500">
        {zh
          ? "生成反馈草稿，发送前可检查。请勿提交个人信息或卡号。反馈需经审核。"
          : "Review the draft before sending. Do not include personal or card information. Reports require review."}
      </p>
      <div className="flex flex-wrap gap-3">
        <select
          className="rounded-lg border border-zinc-400/30 bg-transparent p-2"
          aria-label={zh ? "商户" : "Merchant"}
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {[
            "ChatGPT",
            "Claude",
            "Cursor",
            "GitHub",
            "Cloudflare",
            "Vercel",
            "X Premium",
            "Apple Pay",
            "Google Pay",
            "Alipay",
            "WeChat Pay",
          ].map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        {["Success", "Declined", "Intermittent"].map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={s === status}
            className="rounded-lg border border-zinc-400/30 px-3 py-2 aria-pressed:bg-emerald-400/20"
            onClick={() => setStatus(s)}
          >
            {zh ? ["成功", "失败", "偶尔成功"][i] : s}
          </button>
        ))}
      </div>
      {status && (
        <div className="mt-4 flex flex-wrap gap-4 font-semibold text-emerald-700 dark:text-emerald-300">
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}?${new URLSearchParams({ subject, body }).toString().replaceAll("+", "%20")}`}
          >
            {zh ? "打开邮件草稿" : "Open email draft"} ↗
          </a>
          <a
            href={
              SITE_CONFIG.repoUrl +
              "/issues/new?" +
              new URLSearchParams({ title: subject, body })
            }
            target="_blank"
            rel="noreferrer"
          >
            {zh ? "在 GitHub 公开反馈" : "Public GitHub report"} ↗
          </a>
        </div>
      )}
    </details>
  );
}
