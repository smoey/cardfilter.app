#!/usr/bin/env node
/**
 * Automated catalog & content integrity validator for CardFilter.
 * Runs in CI and locally via `npm run cards:validate`.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { register } from "node:module";

const root = process.cwd();
const loaderCode = `
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
const root = ${JSON.stringify(root)};
export async function resolve(specifier, context, nextResolve) {
  let candidate = null;
  if (specifier.startsWith("@/")) {
    candidate = path.join(root, "src", specifier.slice(2));
  } else if (specifier.startsWith(".") && context.parentURL) {
    candidate = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
  }
  if (candidate) {
    for (const c of [candidate, candidate + ".ts", candidate + ".tsx", path.join(candidate, "index.ts")]) {
      if (fs.existsSync(c) && fs.statSync(c).isFile()) {
        return { url: pathToFileURL(c).href, shortCircuit: true };
      }
    }
  }
  return nextResolve(specifier, context);
}
`;
register("data:text/javascript," + encodeURIComponent(loaderCode));

const { CRYPTO_CARDS, POPULAR_COMPARE_PAIRS } = await import(
  "../src/data/cards.ts"
);
const { GUIDE_ARTICLES } = await import("../src/data/guides.ts");

const errors = [];
const slugMap = new Map();

// 1. Unique slugs, ISO verifiedAt dates, valid URLs, network consistency
const VALID_NETWORKS = new Set([
  "Visa",
  "Mastercard",
  "Amex",
  "UnionPay",
  "Discover",
  "JCB",
]);

for (const card of CRYPTO_CARDS) {
  if (slugMap.has(card.slug)) {
    errors.push(`Duplicate card slug: ${card.slug}`);
  }
  slugMap.set(card.slug, card);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(card.verifiedAt)) {
    errors.push(`Invalid verifiedAt date on ${card.slug}: ${card.verifiedAt}`);
  }

  if (!VALID_NETWORKS.has(card.network)) {
    errors.push(`Invalid network on ${card.slug}: ${card.network}`);
  }

  // Catch obvious card-name vs network mismatches
  if (/\b(amex|american express)\b/i.test(card.name) && card.network !== "Amex") {
    errors.push(`Network mismatch on ${card.slug}: name="${card.name}" but network="${card.network}"`);
  }
  if (/\bunionpay\b|银联/i.test(card.name) && card.network !== "UnionPay") {
    errors.push(`Network mismatch on ${card.slug}: name="${card.name}" but network="${card.network}"`);
  }
  if (/\bjcb\b/i.test(card.name) && card.network !== "JCB") {
    errors.push(`Network mismatch on ${card.slug}: name="${card.name}" but network="${card.network}"`);
  }
  if (/^discover\b/i.test(card.name) && card.network !== "Discover") {
    errors.push(`Network mismatch on ${card.slug}: name="${card.name}" but network="${card.network}"`);
  }

  for (const field of ["pricingUrl", "termsUrl"]) {
    const val = card[field];
    if (val && !/^https?:\/\//i.test(val)) {
      errors.push(`Invalid ${field} on ${card.slug}: ${val}`);
    }
  }

  if (card.minStakeUsd !== undefined && card.minStakeUsd <= 0) {
    errors.push(`Non-positive minStakeUsd on ${card.slug}: ${card.minStakeUsd}`);
  }
}

// 2. Discontinued cards must reference valid active replacementSlugs
for (const card of CRYPTO_CARDS) {
  if (card.status === "discontinued" && !card.replacementSlugs?.length) {
    errors.push(`Discontinued card missing replacementSlugs: ${card.slug}`);
  }
  for (const repl of card.replacementSlugs ?? []) {
    const target = slugMap.get(repl);
    if (!target) {
      errors.push(`Broken replacementSlug: ${card.slug} -> ${repl}`);
    } else if (target.status === "discontinued") {
      errors.push(`Discontinued replacementSlug target: ${card.slug} -> ${repl}`);
    }
  }
}

// 3. Popular compare pairs must exist and be distinct
for (const [a, b] of POPULAR_COMPARE_PAIRS) {
  if (!slugMap.has(a) || !slugMap.has(b) || a === b) {
    errors.push(`Invalid POPULAR_COMPARE_PAIRS entry: [${a}, ${b}]`);
  }
}

// 4. Guides relatedCards must exist and guide slugs must be unique
const guideSlugs = new Set();
for (const g of GUIDE_ARTICLES) {
  if (guideSlugs.has(g.slug)) {
    errors.push(`Duplicate guide slug: ${g.slug}`);
  }
  guideSlugs.add(g.slug);
  for (const ref of g.relatedCards) {
    if (!slugMap.has(ref)) {
      errors.push(`Broken guide relatedCard: ${g.slug} -> ${ref}`);
    }
  }
}

// 5. Guard against stale hardcoded card count copy in top-level metadata files
const staleChecks = [
  { file: "src/config/site.ts", pattern: /\b80\+/ },
  { file: "src/app/opengraph-image.tsx", pattern: /\b80\+/ },
  { file: "src/app/llms-full.txt/route.ts", pattern: /80-Card/ },
  { file: "README.md", pattern: /\b180\s+(active\s+)?cards?\b/i },
];
for (const { file, pattern } of staleChecks) {
  const txt = fs.readFileSync(path.join(root, file), "utf8");
  if (pattern.test(txt)) {
    errors.push(`Stale hardcoded card count matched ${pattern} in ${file}`);
  }
}

if (errors.length > 0) {
  console.error(`Catalog validation failed (${errors.length} issue(s)):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

assert.ok(CRYPTO_CARDS.length >= 600);
console.log(
  `Catalog validation passed: ${CRYPTO_CARDS.length} cards, ${GUIDE_ARTICLES.length} guides, ${POPULAR_COMPARE_PAIRS.length} popular pairs.`
);
