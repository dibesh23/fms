"use client";

import {
  useGetKpisQuery,
  useGetIncomeByCategoryQuery,
  useGetExpenseByCategoryQuery,
} from "@/store/api/dashboardApi";
import { KPICard } from "@/components/dashboard/shared/KPICard";
import { IncomeExpenseChart } from "@/components/dashboard/shared/IncomeExpenseChart";
import { MonthlyCashFlowChart } from "@/components/dashboard/shared/MonthlyCashFlowChart";
import { CategoryPieChart } from "@/components/dashboard/shared/CategoryPieChart";
import { RecentTransactions } from "@/components/dashboard/shared/RecentTransactions";
import { UpcomingReminders } from "@/components/dashboard/shared/UpcomingReminders";

export default function DashboardPage() {
  const { data: kpisData, isLoading: kpisLoading } = useGetKpisQuery();
  const { data: incomeCategoryData, isLoading: incomeCategoryLoading } =
    useGetIncomeByCategoryQuery();
  const { data: expenseCategoryData, isLoading: expenseCategoryLoading } =
    useGetExpenseByCategoryQuery();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Real-time financial overview
        </p>
      </div>

      {kpisLoading ? (
        <p className="text-sm text-gray-400">Loading KPIs...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard label="Today" {...kpisData!.data.today} />
          <KPICard label="This Week" {...kpisData!.data.week} />
          <KPICard label="This Month" {...kpisData!.data.month} />
          <KPICard label="This Year" {...kpisData!.data.year} />
        </div>
      )}

      <IncomeExpenseChart />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryPieChart
          title="Income by Category"
          data={incomeCategoryData?.data ?? []}
          isLoading={incomeCategoryLoading}
        />
        <CategoryPieChart
          title="Expense by Category"
          data={expenseCategoryData?.data ?? []}
          isLoading={expenseCategoryLoading}
        />
      </div>

      <MonthlyCashFlowChart />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentTransactions />
        <UpcomingReminders />
      </div>
    </div>
  );
}
