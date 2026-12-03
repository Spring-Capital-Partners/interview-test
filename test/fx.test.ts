import { test } from "node:test";
import assert from "node:assert/strict";
import { toGbp } from "../src/fx.ts";

const rates = { GBP: 1, GBX: 0.01, USD: 0.79 };

test("GBP stays GBP", () => {
  assert.equal(toGbp(250, "GBP", rates), 250);
});

test("GBX is pence", () => {
  assert.equal(toGbp(1000, "GBX", rates), 10);
});

test("a currency without a rate is an error", () => {
  assert.throws(() => toGbp(100, "CHF", rates), /CHF/);
});
