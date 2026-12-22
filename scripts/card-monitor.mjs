#!/usr/bin/env node
/**
 * CardFilter Catalog Audit & Pricing URL Change Radar
 * Zero-dependency Node.js 20+ ESM script.
 *
 * Usage:
 *   npm run cards:audit        # Offline tier/freshness/issuer health audit
 *   npm run cards:check-links  # Live HTTP liveness + SHA-256 pricing-page change detection
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const CARD_SOURCE_FILES = [
  "src/data/cards.ts",
  "src/data/cards-extra.ts",
  "src/data/cards-wave2.ts",
  "src/data/cards-wave3.ts",
  "src/data/cards-wave4.ts",
  "src/data/cards-wave5.ts",
  "src/data/cards-wave6.ts",
  "src/data/cards-wave7.ts",
  "src/data/cards-wave8.ts",
  "src/data/cards-wave9.ts",
  "src/data/cards-wave10.ts",
  "src/data/cards-wave11.ts",
];
const HASH_CACHE_FILE = path.join(ROOT, "scripts", ".card-pricing-hashes.json");

const checkLinks = process.argv.includes("--check-links");

function getArgValue(flag) {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 && process.argv[idx + 1] ? process.argv[idx + 1] : null;
}

const reportMdPath = getArgValue("--report-md");
const reportJsonPath = getArgValue("--report-json");

const DEFAULT_VERIFIED_AT = {
  "src/data/cards-wave2.ts": "2026-12-18",
  "src/data/cards-wave3.ts": "2026-12-22",
  "src/data/cards-wave4.ts": "2026-12-23",
  "src/data/cards-wave5.ts": "2026-12-23",
  "src/data/cards-wave6.ts": "2026-12-23",
  "src/data/cards-wave7.ts": "2026-12-23",
  "src/data/cards-wave8.ts": "2026-12-23",
  "src/data/cards-wave9.ts": "2026-12-23",
  "src/data/cards-wave10.ts": "2026-12-23",
  "src/data/cards-wave11.ts": "2026-12-23",
};

function extractCardMetaFromTs(filePath) {
  const abs = path.join(ROOT, filePath);
  if (!fs.existsSync(abs)) return [];
  const raw = fs.readFileSync(abs, "utf8");
  const blocks = raw
    .split(/\n\s*\{\s*\n\s*slug:/)
    .slice(1)
    .filter((chunk) => /issuer:\s*"/.test(chunk));

  return blocks.map((chunk) => {
    const str = (key) => {
      const m = chunk.match(new RegExp(`${key}:\\s*"([^"]+)"`));
      return m ? m[1] : null;
    };
    const num = (key) => {
      const m = chunk.match(new RegExp(`${key}:\\s*([0-9_]+)`));
      return m ? Number(m[1].replace(/_/g, "")) : null;
    };
    const slugMatch = chunk.match(/^\s*"([^"]+)"/);
    const slug = slugMatch ? slugMatch[1] : "unknown";
    const status = str("status") || "active";
    const volume = num("monthlyVolumeUsd");
    const explicitTier = num("maintenanceTier");
    const tier =
      explicitTier ||
      (status === "waitlist" || status === "discontinued"
        ? 3
        : (volume ?? 0) >= 10_000_000
          ? 1
          : 2);

    return {
      slug,
      name: str("name") || slug,
      issuer: str("issuer") || "unknown",
      status,
      tier,
      verifiedAt: str("verifiedAt") || DEFAULT_VERIFIED_AT[filePath] || "unknown",
      pricingUrl: str("pricingUrl"),
      termsUrl: str("termsUrl"),
      hasUnverified: chunk.includes("unverifiedFields:"),
      file: filePath,
    };
  });
}

function daysSince(dateStr) {
  if (!dateStr || dateStr === "unknown") return 999;
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.max(0, Math.floor(diff / 86_400_000));
}

async function fetchPageDigest(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
    });
    const html = await res.text();
    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 40_000);
    const hash = crypto.createHash("sha256").update(text).digest("hex").slice(0, 16);
    return { ok: res.ok, status: res.status, hash };
  } catch (err) {
    return { ok: false, status: 0, error: String(err.message || err) };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const cards = CARD_SOURCE_FILES.flatMap(extractCardMetaFromTs);
  const issuers = new Set(cards.map((c) => c.issuer.toLowerCase()));
  const byTier = { 1: 0, 2: 0, 3: 0 };
  const byStatus = { active: 0, waitlist: 0, discontinued: 0, watchlist: 0 };
  const staleTier1 = [];
  const staleTier2 = [];

  for (const c of cards) {
    byTier[c.tier] = (byTier[c.tier] || 0) + 1;
    byStatus[c.status] = (byStatus[c.status] || 0) + 1;
    const age = daysSince(c.verifiedAt);
    if (c.tier === 1 && age > 30) staleTier1.push({ ...c, age });
    if (c.tier === 2 && age > 90) staleTier2.push({ ...c, age });
  }

  console.log("=== CardFilter Catalog Health Audit ===");
  console.log(`Total Cards   : ${cards.length}`);
  console.log(`Unique Issuers: ${issuers.size}`);
  console.log(
    `Status        : active=${byStatus.active}, waitlist=${byStatus.waitlist}, discontinued=${byStatus.discontinued}, watchlist=${byStatus.watchlist}`
  );
  console.log(
    `Maint. Tiers  : Tier 1 (Core)=${byTier[1]}, Tier 2 (Long-tail)=${byTier[2]}, Tier 3 (Archive/Beta)=${byTier[3]}`
  );
  console.log(`Stale Tier 1 (>30d): ${staleTier1.length}`);
  console.log(`Stale Tier 2 (>90d): ${staleTier2.length}`);

  if (staleTier1.length > 0) {
    console.log("\n[Action Required] Tier 1 cards due for biweekly/monthly audit:");
    for (const c of staleTier1.slice(0, 15)) {
      console.log(`  - ${c.name} (${c.slug}) · verified ${c.verifiedAt} (${c.age}d ago)`);
    }
  }

  const withPricingUrl = cards.filter((c) => c.pricingUrl);
  console.log(`\nCards with pricingUrl configured: ${withPricingUrl.length}/${cards.length}`);

  if (!checkLinks) {
    console.log("Tip: run `npm run cards:check-links` to detect live fee-page changes & dead links.");
    return;
  }

  const prevHashes = fs.existsSync(HASH_CACHE_FILE)
    ? JSON.parse(fs.readFileSync(HASH_CACHE_FILE, "utf8"))
    : {};
  const nextHashes = { ...prevHashes };
  const changed = [];
  const broken = [];
  const blocked = [];
  let baselined = 0;

  // Deduplicate URL fetches across tier variants sharing the same official pricing page
  const uniqueUrls = [...new Set(withPricingUrl.map((c) => c.pricingUrl))];
  const urlResults = new Map();
  const CONCURRENCY = 8;
  for (let i = 0; i < uniqueUrls.length; i += CONCURRENCY) {
    const batch = uniqueUrls.slice(i, i + CONCURRENCY);
    const settled = await Promise.all(batch.map(async (u) => [u, await fetchPageDigest(u)]));
    for (const [u, r] of settled) urlResults.set(u, r);
  }

  for (const c of withPricingUrl) {
    const result = urlResults.get(c.pricingUrl);
    if (!result.ok) {
      if (result.status === 403 || result.status === 429) {
        blocked.push({ slug: c.slug, url: c.pricingUrl, status: result.status });
      } else {
        broken.push({ slug: c.slug, url: c.pricingUrl, status: result.status, error: result.error });
      }
      continue;
    }
    if (!prevHashes[c.slug]) {
      baselined += 1;
    } else if (prevHashes[c.slug] !== result.hash) {
      changed.push({ slug: c.slug, name: c.name, url: c.pricingUrl });
    }
    nextHashes[c.slug] = result.hash;
  }

  fs.writeFileSync(HASH_CACHE_FILE, JSON.stringify(nextHashes, null, 2) + "\n", "utf8");
  const okCount = withPricingUrl.length - broken.length - blocked.length;
  console.log(
    `\nLive Check Complete (${uniqueUrls.length} unique URLs across ${withPricingUrl.length} cards):`
  );
  console.log(
    `  OK=${okCount} (newly baselined=${baselined}, changed=${changed.length}), Bot-Protected (403/429)=${blocked.length}, Broken=${broken.length}`
  );
  for (const item of changed) {
    console.log(`  [CHANGED] ${item.name} (${item.slug}) -> ${item.url}`);
  }
  for (const item of blocked) {
    console.log(`  [WAF/403] ${item.slug} (HTTP ${item.status}) -> ${item.url}`);
  }
  for (const item of broken) {
    console.log(`  [BROKEN ] ${item.slug} (HTTP ${item.status}) -> ${item.url}${item.error ? ` (${item.error})` : ""}`);
  }

  writeReports({
    cards,
    issuersCount: issuers.size,
    byTier,
    byStatus,
    staleTier1,
    staleTier2,
    pricingUrlCount: withPricingUrl.length,
    uniqueUrlCount: uniqueUrls.length,
    okCount,
    baselined,
    changed,
    blocked,
    broken,
  });
}

function writeReports(data) {
  if (reportJsonPath) {
    const summary = {
      generatedAt: new Date().toISOString(),
      totalCards: data.cards.length,
      uniqueIssuers: data.issuersCount,
      byTier: data.byTier,
      byStatus: data.byStatus,
      pricingUrlCount: data.pricingUrlCount,
      uniqueUrlCount: data.uniqueUrlCount,
      okCount: data.okCount,
      baselinedCount: data.baselined,
      changedCount: data.changed.length,
      blockedCount: data.blocked.length,
      brokenCount: data.broken.length,
      staleTier1Count: data.staleTier1.length,
      staleTier2Count: data.staleTier2.length,
    };
    fs.writeFileSync(reportJsonPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
  }

  if (reportMdPath) {
    const lines = [
      `## CardFilter 每周卡库与费率巡检报告`,
      ``,
      `- **总卡数**：${data.cards.length} 张（${data.issuersCount} 家发卡方）`,
      `- **分层分布**：Tier 1 核心=${data.byTier[1]} · Tier 2 长尾=${data.byTier[2]} · Tier 3 观察/停服=${data.byTier[3]}`,
      `- **状态分布**：active=${data.byStatus.active} · waitlist=${data.byStatus.waitlist} · discontinued=${data.byStatus.discontinued} · watchlist=${data.byStatus.watchlist}`,
      `- **实时费率页监测**：覆盖 ${data.pricingUrlCount} 张卡（${data.uniqueUrlCount} 个独立 URL）→ OK=${data.okCount}（变动=${data.changed.length}，新建基线=${data.baselined}）· WAF/403=${data.blocked.length} · 死链=${data.broken.length}`,
      ``,
    ];

    if (data.changed.length > 0) {
      lines.push(`### 🔔 检测到费率/条款页面内容变动 (${data.changed.length})`, ``);
      for (const item of data.changed) {
        lines.push(`- [ ] **${item.name}** (\`${item.slug}\`) — [查看官方页面](${item.url})`);
      }
      lines.push(``);
    }

    if (data.broken.length > 0) {
      lines.push(`### ❌ 失效链接 / 无法访问 (${data.broken.length})`, ``);
      for (const item of data.broken) {
        lines.push(
          `- [ ] \`${item.slug}\` (HTTP ${item.status}${item.error ? ` · ${item.error}` : ""}) — ${item.url}`
        );
      }
      lines.push(``);
    }

    if (data.staleTier1.length > 0) {
      lines.push(`### 🕒 超期未复核的 Tier 1 核心卡 (>30天, ${data.staleTier1.length})`, ``);
      for (const c of data.staleTier1) {
        const link = c.pricingUrl ? ` — [官方费率页](${c.pricingUrl})` : "";
        lines.push(`- [ ] **${c.name}** (\`${c.slug}\`) · 上次核验 \`${c.verifiedAt}\` (${c.age}天前)${link}`);
      }
      lines.push(``);
    }

    if (data.blocked.length > 0) {
      lines.push(`### 🛡️ 反爬拦截需按月人工抽查 (${data.blocked.length})`, ``);
      for (const item of data.blocked) {
        lines.push(`- \`${item.slug}\` (HTTP ${item.status}) — ${item.url}`);
      }
      lines.push(``);
    }

    fs.writeFileSync(reportMdPath, lines.join("\n"), "utf8");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
