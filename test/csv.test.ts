import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHoldingsCsv } from "../src/csv.ts";

const header = "account,investor,fund,date,quantity,price,currency";

test("reads a simple row", () => {
  const rows = parseHoldingsCsv(`${header}\nA-1,Amelia Hart,Income,05/05/2026,10,2.5,gbp\n`);
  assert.deepEqual(rows, [
    {
      account: "A-1",
      investor: "Amelia Hart",
      fund: "Income",
      date: "2026-05-05",
      quantity: 10,
      price: 2.5,
      currency: "GBP",
    },
  ]);
});
