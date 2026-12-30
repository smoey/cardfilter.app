import "./catalog-loader.mjs";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const { CRYPTO_CARDS } = await import("../src/data/cards.ts");

// Compare curated fields, never infer a policy change from a pricing page hash.
const snapshot = "scripts/radar-snapshot.json";
const log = "src/data/radar.json";
const read = (file, fallback) =>
  existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : fallback;
const previous = read(snapshot, {});
const hasBaseline = Object.keys(previous).length > 0;
const date = new Date().toISOString().slice(0, 10);
const current = {};
const changes = [];
for (const c of CRYPTO_CARDS) {
  const values = {
    status: c.status,
    network: c.network,
    stake: c.minStakeUsd ?? null,
    annual: c.fees.annualFeeUsd,
    monthly: c.fees.monthlyFeeUsd,
    conversion: c.fees.cryptoConversionPct,
    fx: c.fees.fxNonUsdPct,
    cashback: c.rewards.baseCashbackPct,
    cap: c.rewards.monthlyCapUsd,
    cn: c.eligibility.cnEligibility,
  };
  current[c.slug] = values;
  if (!hasBaseline) continue;
  const old = previous[c.slug];
  for (const [field, after] of Object.entries(values)) {
    if ((!old && field !== "status") || old?.[field] === after) continue;
    changes.push({
      date,
      slug: c.slug,
      field,
      before: old?.[field] ?? null,
      after,
    });
  }
}
writeFileSync(snapshot, JSON.stringify(current, null, 1) + "\n");
writeFileSync(
  log,
  JSON.stringify([...changes, ...read(log, [])].slice(0, 300), null, 2) + "\n",
);
console.log("Catalog changes:", changes.length);
