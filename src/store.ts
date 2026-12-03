import { randomUUID } from "node:crypto";
import type { Holding } from "./types.ts";

const holdings: Holding[] = [];

export function addHoldings(rows: Omit<Holding, "id">[]): number {
  for (const row of rows) {
    holdings.push({ id: randomUUID(), ...row });
  }
  return rows.length;
}

export function allHoldings(): Holding[] {
  return holdings;
}

export function clearHoldings(): void {
  holdings.length = 0;
}
