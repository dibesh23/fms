"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useGetMonthlyCashFlowQuery } from "@/store/api/dashboardApi";
import { formatNPR } from "@/utils/formatCurrency";

export function MonthlyCashFlowChart() {
  const { data, isLoading } = useGetMonthlyCashFlowQuery();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Monthly Cash Flow
      </h3>

      {isLoading ? (
        <div className="h-64 flex items-center justify-center text-sm text-gray-400">
          Loading...
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data?.data ?? []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => `${(v / 100000).toFixed(1)}L`}
            />
            <Tooltip formatter={(value: number) => formatNPR(value)} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line
              type="monotone"
              dataKey="income"
              stroke="#22C55E"
              strokeWidth={2}
              name="Income"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#EF4444"
              strokeWidth={2}
              name="Expense"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="netProfit"
              stroke="#0F5132"
              strokeWidth={2}
              name="Net Profit"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
