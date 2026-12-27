// Run only against the isolated standalone smoke-test release.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.argv[2], ".next");
const manifest = JSON.parse(readFileSync(join(dist, "prerender-manifest.json"), "utf8"));
assert.equal(manifest.dynamicRoutes["/[locale]/compare/[pair]"].fallback, false);
const cache = join(dist, "server/route-cache");
const files = () => existsSync(cache) ? readdirSync(cache, { recursive: true }).sort() : [];

const base = "http://127.0.0.1:3100";

// Next 15 can copy even prebuilt pages into route-cache on first access.
for (const prefix of ["/compare", "/zh/compare"]) {
  for (const path of ["", "/etherfi-cash-vs-redotpay"]) {
    const response = await fetch(base + prefix + path, { redirect: "manual" });
    assert.equal(response.status, 200);
    await response.arrayBuffer();
  }
}
const before = files();

for (const locale of ["en", "zh"]) {
  const prefix = locale === "zh" ? "/zh/compare" : "/compare";
  assert.ok(manifest.routes[`/${locale}/compare`]);
  for (const [path, status] of [
    ["/etherfi-cash-vs-redotpay", 200],
    ["/redotpay-vs-etherfi-cash", 307],
    ["/unknown-card-vs-redotpay", 404],
    ["?cards=redotpay,etherfi-cash", 200],
    ["?cards=kast-card,redotpay,etherfi-cash", 200],
  ]) {
    const response = await fetch(base + prefix + path, { redirect: "manual" });
    await response.arrayBuffer();
    assert.equal(response.status, status, prefix + path);
    if (status === 307) {
      const target = new URL(response.headers.get("location"), base);
      assert.equal(target.pathname, prefix);
      assert.equal(target.searchParams.get("cards"), "redotpay,etherfi-cash");
    }
  }
}
assert.deepEqual(files(), before, "Comparison requests created runtime cache entries");
