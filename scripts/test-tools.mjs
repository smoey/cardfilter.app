import assert from "node:assert/strict";
import { test } from "node:test";
import {
  annualBreakEven,
  depositQuote,
  calculateCardEconomics,
  rankCardsByNetReturn,
} from "../src/lib/calculator.ts";

test("reverse quote uses the smallest budget that covers the requested cents", () => {
  for (const amount of [0.01, 25.55, 1000, 5500.05]) {
    for (const rate of [0, 1.2, 2.75, 99.99]) {
      const quote = (mode, value) =>
        depositQuote(mode, value, rate, 1.23, 0.37);
      const { requiredSend } = quote("target", amount);
      assert.equal(quote("budget", requiredSend).received, amount);
      assert.ok(quote("budget", requiredSend - 0.01).received < amount);
    }
  }
  assert.equal(depositQuote("budget", 1, 1.2, 2, 0).insufficient, true);
});

test("fixed costs, zero margin and monthly reward limits", () => {
  assert.equal(annualBreakEven(0, 0, 0, null), 0);
  assert.equal(annualBreakEven(120, 2, 2, null), null);
  assert.equal(annualBreakEven(120, 2, 1, 20), 12000);
  assert.equal(annualBreakEven(120, 2, 1, 19.99), null);
});

test("cost preview caps rewards monthly, separates non-USD spending, and amortizes multi-year fees", () => {
  const card = {
    fees: {
      virtualIssuanceUsd: 10,
      physicalIssuanceUsd: null,
      annualFeeUsd: 20,
      monthlyFeeUsd: 2,
      cryptoConversionPct: 1,
      fxUsdPct: 0,
      fxNonUsdPct: 2,
    },
    rewards: { baseCashbackPct: 3, monthlyCapUsd: 10 },
  };
  const result12 = calculateCardEconomics(card, {
    monthlyUsdSpend: 500,
    monthlyNonUsdSpend: 200,
    needPhysical: false,
  });
  assert.equal(result12.hitCashbackCap, true);
  assert.equal(result12.annualCashback, 120);
  assert.equal(result12.fxCost, 48);
  assert.equal(result12.netAnnualUsd, -66);

  const result24 = calculateCardEconomics(card, {
    monthlyUsdSpend: 500,
    monthlyNonUsdSpend: 200,
    needPhysical: false,
    months: 24,
  });
  // One-time $10 issuance paid once, $20/yr annual fee paid twice ($40), $2/mo paid 24x ($48)
  assert.equal(result24.issuanceCost, 10);
  assert.equal(result24.annualFixedFees, 88);
  assert.equal(result24.annualCashback, 240);
});

test("rankCardsByNetReturn excludes discontinued, unverified, high-stake, and virtual-only cards when requested", () => {
  const sampleCards = [
    {
      name: "Active Physical",
      status: "active",
      category: "crypto",
      fees: { virtualIssuanceUsd: 0, physicalIssuanceUsd: 10, annualFeeUsd: 0, monthlyFeeUsd: 0, cryptoConversionPct: 0, fxUsdPct: 0, fxNonUsdPct: 0 },
      rewards: { baseCashbackPct: 3, monthlyCapUsd: 100 },
      eligibility: { cnEligibility: "supported" },
    },
    {
      name: "Active Virtual Only",
      status: "active",
      category: "crypto",
      fees: { virtualIssuanceUsd: 0, physicalIssuanceUsd: null, annualFeeUsd: 0, monthlyFeeUsd: 0, cryptoConversionPct: 0, fxUsdPct: 0, fxNonUsdPct: 0 },
      rewards: { baseCashbackPct: 4, monthlyCapUsd: 100 },
      eligibility: { cnEligibility: "not-supported" },
    },
    {
      name: "Discontinued High CB",
      status: "discontinued",
      category: "crypto",
      fees: { virtualIssuanceUsd: 0, physicalIssuanceUsd: 0, annualFeeUsd: 0, monthlyFeeUsd: 0, cryptoConversionPct: 0, fxUsdPct: 0, fxNonUsdPct: 0 },
      rewards: { baseCashbackPct: 5, monthlyCapUsd: null },
      eligibility: { cnEligibility: "supported" },
    },
    {
      name: "Whale Stake Card",
      status: "active",
      category: "crypto",
      minStakeUsd: 500000,
      fees: { virtualIssuanceUsd: 0, physicalIssuanceUsd: 0, annualFeeUsd: 0, monthlyFeeUsd: 0, cryptoConversionPct: 0, fxUsdPct: 0, fxNonUsdPct: 0 },
      rewards: { baseCashbackPct: 8, monthlyCapUsd: null },
      eligibility: { cnEligibility: "not-supported" },
    },
    {
      name: "Unverified Fee Card",
      status: "active",
      category: "crypto",
      unverifiedFields: ["fx"],
      fees: { virtualIssuanceUsd: 0, physicalIssuanceUsd: 0, annualFeeUsd: 0, monthlyFeeUsd: 0, cryptoConversionPct: 0, fxUsdPct: 0, fxNonUsdPct: 0 },
      rewards: { baseCashbackPct: 6, monthlyCapUsd: null },
      eligibility: { cnEligibility: "supported" },
    },
  ];

  const defaultRanked = rankCardsByNetReturn(sampleCards, {
    monthlyUsdSpend: 1000,
    monthlyNonUsdSpend: 0,
    needPhysical: false,
  });
  assert.deepEqual(
    defaultRanked.map((r) => r.card.name),
    ["Active Virtual Only", "Active Physical"]
  );

  const physicalRanked = rankCardsByNetReturn(sampleCards, {
    monthlyUsdSpend: 1000,
    monthlyNonUsdSpend: 0,
    needPhysical: true,
  });
  assert.deepEqual(
    physicalRanked.map((r) => r.card.name),
    ["Active Physical"]
  );

  const withStake = rankCardsByNetReturn(
    sampleCards,
    { monthlyUsdSpend: 1000, monthlyNonUsdSpend: 0, needPhysical: false },
    { excludeHighStake: false }
  );
  assert.equal(withStake[0].card.name, "Whale Stake Card");
});
