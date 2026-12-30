import "./catalog-loader.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
const { catalogs, calculatorSeed, wallSeed } =
  await import("../src/lib/catalog-server.ts");
const { DEFAULT_SPEND, rankCardsByNetReturn } =
  await import("../src/lib/calculator.ts");
const { listings, topics } = await import("../src/lib/explore.ts");
const { defaultProfile, encodeProfile, readProfile, matchCards } =
  await import("../src/lib/match.ts");
const { CRYPTO_CARDS } = await import("../src/data/cards.ts");
const { buildWaveCard } = await import("../src/data/wave-builder.ts");
const slugs = (rows) => rows.map((row) => row.card.slug);

test("unknowns are not positive evidence", () => {
  const blank = buildWaveCard({});
  assert.equal(blank.verifiedAt, undefined);
  assert.equal(blank.wallets.applePay, null);
  assert.equal(blank.eligibility.euSupported, null);
  assert.equal(blank.aiSaasMatrix.chatgpt, "untested");
  const unknown = catalogs.en.cards.find(
    (c) => c.status === "active" && c.wallets.applePay === null,
  );
  assert.ok(unknown);
  assert.equal(
    listings([unknown], "merchants", "apple-pay")[0].status,
    "untested",
  );
  assert.equal(
    matchCards([unknown], { ...defaultProfile, apple: true }).length,
    0,
  );
});

test("share links round trip and reject malformed input", () => {
  const plan = {
    ...defaultProfile,
    region: "cn",
    goal: "ai",
    passport: true,
    usd: 0,
    other: 700,
  };
  assert.deepEqual(readProfile("#plan=" + encodeProfile(plan)), plan);
  for (const bad of [
    "#plan=xx.net.0.0.0.100.0",
    "#plan=any.net.0.0.0.0.0",
    "#plan=any.net.0.0.0.9999999.0",
  ])
    assert.equal(readProfile(bad), null);
});
for (const locale of ["en", "zh"]) {
  const cards = catalogs[locale].cards;
  test(
    locale + " preserves current ranking and excludes ineligible cards",
    () => {
      const original = rankCardsByNetReturn(CRYPTO_CARDS, DEFAULT_SPEND);
      const result = matchCards(cards, defaultProfile);
      assert.ok(result.length > 0);
      assert.deepEqual(slugs(result), slugs(original));
      assert.deepEqual(
        result.map((r) => r.netAnnualUsd),
        original.map((r) => r.netAnnualUsd),
      );
      assert.deepEqual(
        calculatorSeed(locale).initial.map((c) => c.slug),
        slugs(original).slice(0, 30),
      );
      assert.ok(wallSeed(locale).initial.length === 18);
      for (const row of result)
        assert.ok(row.card.status === "active" && !row.card.minStakeUsd);
      for (const { card } of matchCards(cards, {
        ...defaultProfile,
        region: "us",
        physical: true,
        goal: "ai",
      })) {
        assert.ok(
          card.regions.us &&
            card.fees.physicalIssuanceUsd !== null &&
            card.aiSaasMatrix.chatgpt === "verified" &&
            card.aiSaasMatrix.claude === "verified",
        );
      }
      for (const [section, items] of Object.entries(topics)) {
        for (const topic of Object.keys(items))
          assert.ok(listings(cards, section, topic).length, topic);
      }
    },
  );
}

test("usage counts are opt-in and refuse unknown events or privacy opt-outs", async () => {
  const { POST } = await import("../src/app/api/events/route.ts");
  const old = process.env.NEXT_PUBLIC_USAGE_COUNTS;
  const submit = (event, extra = {}) =>
    POST(
      new Request("http://localhost/api/events", {
        method: "POST",
        headers: {
          "sec-fetch-site": "same-origin",
          "x-cardfilter-event": event,
          ...extra,
        },
      }),
    ).status;
  try {
    process.env.NEXT_PUBLIC_USAGE_COUNTS = "0";
    assert.equal(submit("report_saved"), 404);
    process.env.NEXT_PUBLIC_USAGE_COUNTS = "1";
    assert.equal(submit("unknown"), 400);
    assert.equal(submit("report_saved", { "sec-gpc": "1" }), 400);
    assert.equal(
      submit("report_saved", { "sec-fetch-site": "cross-site" }),
      400,
    );
    assert.equal(submit("report_saved"), 204);
  } finally {
    if (old === undefined) delete process.env.NEXT_PUBLIC_USAGE_COUNTS;
    else process.env.NEXT_PUBLIC_USAGE_COUNTS = old;
  }
});
