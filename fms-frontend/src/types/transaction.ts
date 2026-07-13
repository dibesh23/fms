export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  date: string; // ISO 8601, e.g. "2025-01-15T10:30:00.000Z"
  amount: number; // NPR, 500–150000
  categoryName: string; // from approved category list
  description: string;
}

export interface KPIPeriodData {
  income: number;
  expense: number;
  profit: number; // income - expense
}

export interface KPIData {
  today: KPIPeriodData;
  week: KPIPeriodData;
  month: KPIPeriodData;
  year: KPIPeriodData;
}

export interface ChartDataPoint {
  label: string;
  income: number;
  expense: number;
  profit: number;
}

export interface CategoryBreakdownItem {
  category: string;
  amount: number;
  percent: number; // 0–100; all items in a result sum to 100
}

export interface MonthlyCashFlowItem {
  month: string; // abbreviated month name, e.g. "Jan"
  income: number;
  expense: number;
  profit: number;
}
