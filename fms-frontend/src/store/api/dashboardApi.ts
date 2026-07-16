import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";

interface KpiPeriodData {
  income: number;
  expense: number;
  profit: number;
}

interface KpisResponse {
  today: KpiPeriodData;
  week: KpiPeriodData;
  month: KpiPeriodData;
  year: KpiPeriodData;
}

interface ChartPoint {
  label: string;
  income: number;
  expense: number;
  profit: number;
}

interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  amount: number;
  percentage: number;
}

interface CashFlowPoint {
  month: string;
  income: number;
  expense: number;
  netProfit: number;
}

interface RecentTransaction {
  id: string;
  type: "income" | "expense";
  date: string;
  amount: number;
  category: string;
  description: string;
}

interface Reminder {
  id: string;
  title: string;
  reminderDate: string;
  priority: string;
  status: string;
}

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getKpis: builder.query<{ success: boolean; data: KpisResponse }, void>({
      query: () => ({ url: "/dashboard/kpis" }),
    }),
    getIncomeExpenseChart: builder.query<
      { success: boolean; data: ChartPoint[] },
      string
    >({
      query: (period) => ({
        url: "/dashboard/chart/income-expense",
        params: { period },
      }),
    }),
    getIncomeByCategory: builder.query<
      { success: boolean; data: CategoryBreakdown[] },
      void
    >({
      query: () => ({ url: "/dashboard/chart/income-by-category" }),
    }),
    getExpenseByCategory: builder.query<
      { success: boolean; data: CategoryBreakdown[] },
      void
    >({
      query: () => ({ url: "/dashboard/chart/expense-by-category" }),
    }),
    getMonthlyCashFlow: builder.query<
      { success: boolean; data: CashFlowPoint[] },
      number | void
    >({
      query: (year) => ({
        url: "/dashboard/chart/monthly-cash-flow",
        params: year ? { year } : {},
      }),
    }),
    getRecentTransactions: builder.query<
      { success: boolean; data: RecentTransaction[] },
      void
    >({
      query: () => ({ url: "/dashboard/recent-transactions" }),
    }),
    getUpcomingReminders: builder.query<
      { success: boolean; data: Reminder[] },
      void
    >({
      query: () => ({ url: "/dashboard/upcoming-reminders" }),
    }),
  }),
});

export const {
  useGetKpisQuery,
  useGetIncomeExpenseChartQuery,
  useGetIncomeByCategoryQuery,
  useGetExpenseByCategoryQuery,
  useGetMonthlyCashFlowQuery,
  useGetRecentTransactionsQuery,
  useGetUpcomingRemindersQuery,
} = dashboardApi;
