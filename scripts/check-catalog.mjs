// Exercise the HTTP path (including decompression) on the packaged release.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const app = join(process.argv[2], ".next/server/app");
for (const locale of ["en", "zh"]) {
  const urls = (route) => [
    ...new Set(
      readFileSync(join(app, locale + route + ".html"), "utf8").match(
        /\/catalog\/[a-z]+-[a-f0-9]+\.json\.gz/g,
      ),
    ),
  ];
  const [url] = urls("");
  assert.ok(url);
  for (const route of [
    "/calculator",
    "/tools/net-cashback",
    "/scenarios/ai-subscriptions",
    "/match",
    "/merchants/chatgpt",
    "/rankings/net-rewards",
    "/countries/asia-pacific",
  ]) {
    assert.deepEqual(urls(route), [url]);
  }
  const favorites = urls("/favorites");
  assert.ok(favorites.includes(url) && favorites.length > 1);
  const parts = [];
  let full;
  for (const path of favorites) {
    const response = await fetch("http://127.0.0.1:3100" + path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("cache-control"), /immutable/);
    assert.equal(response.headers.get("content-encoding"), "gzip");
    const body = await response.text();
    assert.ok(
      path.includes(
        createHash("sha256").update(body).digest("hex").slice(0, 20),
      ),
    );
    const cards = JSON.parse(body);
    if (path === url) full = cards;
    else parts.push(...cards);
  }
  const sorted = (cards) => cards.sort((a, b) => a.slug.localeCompare(b.slug));
  assert.ok(
    full.length && new Set(full.map((c) => c.slug)).size === full.length,
  );
  assert.deepEqual(sorted(parts), sorted(full));
  console.log(locale, full.length, "cards, all catalog resources verified");
}
