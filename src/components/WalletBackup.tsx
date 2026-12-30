"use client";
import { useState } from "react";
import type { useWallet } from "./Wallet";
import type { Locale } from "@/types/card";

type State = ReturnType<typeof useWallet>;
const encoder = new TextEncoder();
const magic = encoder.encode("CFW1");
async function derive(password: string, salt: Uint8Array<ArrayBuffer>) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    key,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

export function WalletBackup({
  wallet,
  slugs,
  locale,
  restore,
}: {
  wallet: State;
  slugs: string[];
  locale: Locale;
  restore: (ids: string[]) => void;
}) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const t = (en: string, zh: string) => (locale === "zh" ? zh : en);

  async function run(file?: File) {
    if (busy || password.length < 12) return;
    setBusy(true);
    setMessage("");
    try {
      if (!file) {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const data = slugs.map((slug) => [slug, wallet.items[slug] ?? {}]);
        const cipher = await crypto.subtle.encrypt(
          { name: "AES-GCM", iv },
          await derive(password, salt),
          encoder.encode(JSON.stringify(data)),
        );
        const a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob([magic, salt, iv, cipher], {
            type: "application/octet-stream",
          }),
        );
        a.download = "cardfilter-wallet.cfw";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
        setMessage(t("Backup downloaded", "备份已下载"));
      } else {
        if (file.size > 2 * 1024 * 1024 || file.size < 48) throw new Error();
        const bytes = new Uint8Array(await file.arrayBuffer());
        if (!magic.every((n, i) => n === bytes[i])) throw new Error();
        const raw = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv: bytes.slice(20, 32) },
          await derive(password, bytes.slice(4, 20)),
          bytes.slice(32),
        );
        const list = JSON.parse(new TextDecoder().decode(raw));
        if (!Array.isArray(list)) throw new Error();
        const allowed = new Set(process.env.CARD_SLUGS?.split(","));
        const entries: State["items"] = {};
        for (const [slug, item] of list) {
          if (!allowed.has(slug)) continue;
          const { group, renewal, month, earned, seen } = item;
          if (
            group !== undefined &&
            !["owned", "saved", "watch"].includes(group)
          )
            throw new Error();
          if (
            renewal !== undefined &&
            (typeof renewal !== "string" ||
              (renewal !== "" &&
                (!/^\d{4}-\d\d-\d\d$/.test(renewal) ||
                  !Number.isFinite(Date.parse(renewal)))))
          )
            throw new Error();
          if (earned !== undefined && (!Number.isFinite(earned) || earned < 0))
            throw new Error();
          entries[slug] = {
            group,
            renewal,
            earned,
            month: typeof month === "string" ? month : undefined,
            seen: typeof seen === "string" ? seen : undefined,
          };
        }
        const ids = Object.keys(entries);
        if (!ids.length) throw new Error();
        if (
          !confirm(
            t(
              "Merge " +
                ids.length +
                " cards? Backup values replace matching entries.",
              "合并 " + ids.length + " 张卡？同名记录会使用备份中的值。",
            ),
          )
        )
          return;
        if (!wallet.merge(entries)) throw new Error();
        restore(ids);
        setMessage(t("Wallet merged", "卡包已合并"));
      }
      setPassword("");
    } catch {
      setMessage(
        t(
          "Check your password, backup file and browser storage.",
          "请检查密码、备份文件及浏览器存储权限。",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  const disabled = busy || password.length < 12 || !wallet.ready;
  return (
    <details className="rounded-2xl surface-card p-4 text-sm">
      <summary className="cursor-pointer font-semibold">
        {t("Encrypted backup & restore", "加密备份与恢复")}
      </summary>
      <p className="my-3 text-xs">
        {t(
          "Only the exported file is encrypted. Keep its password safe. It cannot be recovered.",
          "仅导出文件加密。请保管密码，遗失后无法恢复。",
        )}
      </p>
      <div className="flex flex-wrap gap-3">
        <input
          type="password"
          autoComplete="new-password"
          className="min-w-0 rounded-xl border border-zinc-500/30 bg-transparent p-3"
          value={password}
          aria-label={t("Backup password", "备份密码")}
          placeholder={t("At least 12 characters", "至少 12 位密码")}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="button"
          disabled={disabled || !slugs.length}
          className="rounded-xl bg-emerald-300 px-4 py-3 font-semibold text-black disabled:opacity-50"
          onClick={() => run()}
        >
          {t("Export", "导出")}
        </button>
        <label
          className={
            "cursor-pointer rounded-xl border border-zinc-500/30 p-3 focus-within:ring-2 " +
            (disabled ? "opacity-50" : "")
          }
        >
          {t("Restore file", "选择备份恢复")}
          <input
            className="sr-only"
            type="file"
            accept=".cfw"
            disabled={disabled}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) run(file);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      <p role="status">{busy ? t("Working…", "处理中…") : message}</p>
    </details>
  );
}
