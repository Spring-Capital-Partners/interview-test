import { toGbp } from "./fx.ts";
import type { FxRates, Holding } from "./types.ts";

export type FundValues = Record<string, number>;

/** GBP value of each fund on `date` (YYYY-MM-DD). */
export function fundValues(holdings: Holding[], date: string, rates: FxRates): FundValues {
  const totals: FundValues = {};
  for (const h of holdings) {
    if (h.date < date) {
      const value = toGbp(h.quantity * h.price, h.currency, rates);
      totals[h.fund] = (totals[h.fund] ?? 0) + value;
    }
  }
  for (const fund of Object.keys(totals)) {
    totals[fund] = Math.round(totals[fund] * 100) / 100;
  }
  return totals;
}
