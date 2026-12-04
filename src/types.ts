export interface Holding {
  id: string;
  account: string;
  investor: string;
  fund: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  quantity: number;
  price: number;
  currency: string;
}

export type FxRates = Record<string, number>;
