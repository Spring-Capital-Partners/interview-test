import { test } from "node:test";
import assert from "node:assert/strict";
import { fundValues } from "../src/report.ts";
import type { Holding } from "../src/types.ts";

const rates = { GBP: 1 };

function holding(over: Partial<Holding>): Holding {
  return {
    id: "x",
    account: "A-1",
    investor: "Test",
    fund: "Income",
    date: "2026-05-01",
    quantity: 100,
    price: 1,
    currency: "GBP",
    ...over,
  };
}

test("values one holding", () => {
  const values = fundValues([holding({})], "2026-06-01", rates);
  assert.deepEqual(values, { Income: 100 });
});

test("a later snapshot replaces the earlier one", () => {
  const values = fundValues(
    [holding({ date: "2026-05-01", quantity: 100 }), holding({ date: "2026-05-20", quantity: 150 })],
    "2026-06-01",
    rates,
  );
  assert.deepEqual(values, { Income: 150 });
});
