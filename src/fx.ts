import type { FxRates } from "./types.ts";

/** Converts an amount in `currency` to GBP. */
export function toGbp(amount: number, currency: string, rates: FxRates): number {
  const rate = rates[currency] ?? 1;
  return amount * rate;
}
