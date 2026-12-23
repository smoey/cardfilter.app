import assert from "node:assert/strict";
import { test } from "node:test";
import {
  annualBreakEven,
  depositQuote,
  calculateCardEconomics,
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

test("cost preview caps rewards monthly and separates non-USD spending", () => {
  const result = calculateCardEconomics(
    {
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
    },
    { monthlyUsdSpend: 500, monthlyNonUsdSpend: 200, needPhysical: false },
  );
  assert.equal(result.hitCashbackCap, true);
  assert.equal(result.annualCashback, 120);
  assert.equal(result.fxCost, 48);
  assert.equal(result.netAnnualUsd, -66);
});
