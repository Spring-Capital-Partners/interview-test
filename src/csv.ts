import type { Holding } from "./types.ts";

type ParsedRow = Omit<Holding, "id">;

function toIsoDate(ukDate: string): string {
  const [month, day, year] = ukDate.split("/").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
}

function parseLine(line: string): ParsedRow {
  const [account, investor, fund, date, quantity, price, currency] = line.split(",");
  return {
    account: account.trim(),
    investor: investor.trim(),
    fund: fund.trim(),
    date: toIsoDate(date.trim()),
    quantity: Number(quantity),
    price: Number(price),
    currency: currency.trim().toUpperCase(),
  };
}

export function parseHoldingsCsv(text: string): ParsedRow[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  const rows: ParsedRow[] = [];
  for (const line of lines.slice(1)) {
    try {
      rows.push(parseLine(line));
    } catch {
      continue;
    }
  }
  return rows;
}
