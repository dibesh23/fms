"use client";

import { useState, useEffect } from "react";
import { Sidebar, type ActiveChart } from "@/components/dashboard/Sidebar";
import { KPICard } from "@/components/dashboard/KPICard";
import { IncomeExpenseChart } from "@/components/dashboard/IncomeExpenseChart";
import { CategoryDonutChart } from "@/components/dashboard/CategoryDonutChart";
import { CashFlowChart } from "@/components/dashboard/CashFlowChart";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { UpcomingReminders } from "@/components/dashboard/UpcomingReminders";
import { getKPIs } from "@/mocks/transactions";
import type { KPIData } from "@/types/transaction";

const CHART_LABELS: Record<ActiveChart, string> = {
  "income-expense": "Income vs Expense",
  "income-category": "Income by Category",
  "expense-category": "Expense by Category",
  "cash-flow": "Monthly Cash Flow",
};

export default function DashboardPage() {
  const [activeChart, setActiveChart] = useState<ActiveChart>("income-expense");
  const [kpiData, setKpiData] = useState<KPIData | null>(null);

  useEffect(() => {
    let cancelled = false;
    getKPIs()
      .then((data) => {
        if (!cancelled) setKpiData(data);
      })
      .catch(console.error);
    return () => {
      cancelled = true;
    };
  }, []);

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      {/* ── Sidebar ── */}
      <Sidebar activeChart={activeChart} onChartChange={setActiveChart} />

      {/* ── Main content — offset by sidebar width ── */}
      <main className="ml-60 flex-1 min-h-screen p-6 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-text-dark">Dashboard</h1>
          <p className="text-sm text-text-muted mt-0.5">{today}</p>
        </div>

        {/* ── KPI Grid — always visible ── */}
        <section>
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">
            Key Metrics
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiData === null ? (
              Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-gray-200 rounded-xl h-20"
                />
              ))
            ) : (
              <>
                {/* Row 1 — Income */}
                <KPICard
                  label="Today — Income"
                  amount={kpiData.today.income}
                  variant="income"
                />
                <KPICard
                  label="This Week — Income"
                  amount={kpiData.week.income}
                  variant="income"
                />
                <KPICard
                  label="This Month — Income"
                  amount={kpiData.month.income}
                  variant="income"
                />
                <KPICard
                  label="This Year — Income"
                  amount={kpiData.year.income}
                  variant="income"
                />
                {/* Row 2 — Expense */}
                <KPICard
                  label="Today — Expense"
                  amount={kpiData.today.expense}
                  variant="expense"
                />
                <KPICard
                  label="This Week — Expense"
                  amount={kpiData.week.expense}
                  variant="expense"
                />
                <KPICard
                  label="This Month — Expense"
                  amount={kpiData.month.expense}
                  variant="expense"
                />
                <KPICard
                  label="This Year — Expense"
                  amount={kpiData.year.expense}
                  variant="expense"
                />
                {/* Row 3 — Net Profit */}
                <KPICard
                  label="Today — Net Profit"
                  amount={kpiData.today.profit}
                  variant="profit"
                />
                <KPICard
                  label="This Week — Net Profit"
                  amount={kpiData.week.profit}
                  variant="profit"
                />
                <KPICard
                  label="This Month — Net Profit"
                  amount={kpiData.month.profit}
                  variant="profit"
                />
                <KPICard
                  label="This Year — Net Profit"
                  amount={kpiData.year.profit}
                  variant="profit"
                />
              </>
            )}
          </div>
        </section>

        {/* ── Active Chart — one at a time ── */}
        <section>
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">
            {CHART_LABELS[activeChart]}
          </h2>
          <div>
            {activeChart === "income-expense" && <IncomeExpenseChart />}
            {activeChart === "income-category" && (
              <CategoryDonutChart type="income" title="Income by Category" />
            )}
            {activeChart === "expense-category" && (
              <CategoryDonutChart type="expense" title="Expense by Category" />
            )}
            {activeChart === "cash-flow" && <CashFlowChart />}
          </div>
        </section>

        {/* ── Transactions + Reminders — always visible ── */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentTransactions />
          <UpcomingReminders />
        </section>
      </main>
    </>
  );
}
