"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useGetIncomeExpenseChartQuery } from "@/store/api/dashboardApi";
import { formatNPR } from "@/utils/formatCurrency";

const periods = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

export function IncomeExpenseChart() {
  const [period, setPeriod] = useState("monthly");
  const { data, isLoading } = useGetIncomeExpenseChartQuery(period);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">
          Income vs Expense
        </h3>
        <div className="flex gap-1">
          {periods.map((p) => (
            <button
              key={p.value}
              onClick={() => setPeriod(p.value)}
              className={`text-xs px-2.5 py-1 rounded-md ${
                period === p.value
                  ? "bg-[#0F5132] text-white"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="h-64 flex items-center justify-center text-sm text-gray-400">
          Loading...
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data?.data ?? []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              tickCount={6}
            />
            <Tooltip formatter={(value: number) => formatNPR(value)} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar
              dataKey="income"
              fill="#22C55E"
              name="Income"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="expense"
              fill="#EF4444"
              name="Expense"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
