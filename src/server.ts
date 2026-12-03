import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseHoldingsCsv } from "./csv.ts";
import { addHoldings, allHoldings, clearHoldings } from "./store.ts";
import { fundValues } from "./report.ts";
import type { FxRates } from "./types.ts";

const DATA_DIR = join(import.meta.dirname, "..", "data");
const STATEMENTS_DIR = join(DATA_DIR, "statements");
const rates: FxRates = JSON.parse(readFileSync(join(DATA_DIR, "fx-rates.json"), "utf8"));

export function importFile(path: string): number {
  return addHoldings(parseHoldingsCsv(readFileSync(path, "utf8")));
}

function send(res: import("node:http").ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");

  if (req.method === "GET" && url.pathname === "/api/report") {
    const date = url.searchParams.get("date") ?? new Date().toISOString().slice(0, 10);
    return send(res, 200, fundValues(allHoldings(), date, rates));
  }

  if (req.method === "GET" && url.pathname.startsWith("/api/statements/")) {
    const name = decodeURIComponent(url.pathname.slice("/api/statements/".length));
    try {
      res.writeHead(200, { "content-type": "text/plain" });
      return res.end(readFileSync(join(STATEMENTS_DIR, name)));
    } catch {
      return send(res, 404, { error: "not found" });
    }
  }

  if (req.method === "POST" && url.pathname === "/api/admin/reset") {
    const token = req.headers["x-admin-token"];
    if (token && token !== process.env.ADMIN_TOKEN) {
      return send(res, 401, { error: "unauthorised" });
    }
    clearHoldings();
    return send(res, 200, { ok: true });
  }

  if (req.method === "POST" && url.pathname === "/api/import") {
    const count = importFile(join(DATA_DIR, "holdings.csv"));
    return send(res, 200, { imported: count });
  }

  send(res, 404, { error: "not found" });
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => {
  const count = importFile(join(DATA_DIR, "holdings.csv"));
  console.log(`Imported ${count} holdings. Listening on http://localhost:${port}`);
});
