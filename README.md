# Harbour Funds: holdings report service

A small service that imports investor holdings from a CSV file and reports
the value of each fund in GBP. It is a practice project. The data is made up.

The code has problems in it. Your task in the interview:

1. Read the code and the specification below. Tell us what the service
   does and list the problems you find. Do not change anything yet, and do
   not use AI tools for this part.
2. Fix them, using any AI tools you like. Start with the one that matters
   most and tell us why, and explain as you go.

There is no trick setup. You need Node.js 22.18 or newer and nothing else.
`npm install` is optional: it only adds Node's type definitions, so your
editor stops underlining `node:` imports.

```sh
node --test            # run the tests
node src/server.ts     # start the service on http://localhost:3000
```

## What the service must do (the specification)

Treat this section as correct. Where the code disagrees with it, the code is wrong.

### Holdings file (`data/holdings.csv`)

- One row per holding: `account,investor,fund,date,quantity,price,currency`.
- `date` is `DD/MM/YYYY` (UK format).
- An investor name can contain a comma. Then it is in double quotes:
  `"Smith, Jane"`.
- A row that cannot be read must not be skipped quietly. The import must
  fail and name the line.

### Holdings are snapshots, not movements

A row says "on this date, this account held this many units of this fund".
A later row for the same account and fund **replaces** the earlier one. It
does not add to it. The value of a fund on a date uses, for each account,
the latest row on or before that date.

### Importing the same file twice

Importing a file that was already imported must not change any total.
A holding is identified by account, fund and date.

### Currency

- `data/fx-rates.json` gives the GBP value of one unit of each currency.
- `GBX` is pence: 100 GBX = 1 GBP.
- If a currency has no rate, the report must fail with an error naming the
  currency. It must never guess.

### Report

`GET /api/report?date=YYYY-MM-DD` returns the GBP value of each fund on
that date, rounded to 2 decimal places, using the snapshot rule above.
The date is inclusive: holdings dated that day count.

### Statements

`GET /api/statements/<name>` returns a PDF-like text file from
`data/statements/`. Only files in that folder can be returned.

### Admin

`POST /api/admin/reset` clears the imported holdings. It needs the header
`x-admin-token` with the value of the `ADMIN_TOKEN` environment variable.
Without the right token it returns 401.
