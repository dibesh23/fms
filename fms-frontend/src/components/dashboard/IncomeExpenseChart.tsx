"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Cell,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { incomeExpenseData } from "@/data/incomeExpenseData";
import type { ChartDataPoint } from "@/types/transaction";

type Period = "daily" | "weekly" | "monthly" | "yearly";

const PERIODS: { value: Period; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

function formatNPR(value: number) {
  if (value >= 100000) return `NPR ${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `NPR ${(value / 1000).toFixed(0)}K`;
  return `NPR ${value}`;
}

interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-3 text-sm min-w-[160px]">
      <p className="font-semibold text-text-dark mb-2">{label}</p>
      {payload.map((entry) => (
        <div
          key={entry.name}
          className="flex items-center justify-between gap-4"
        >
          <span
            className="flex items-center gap-1.5"
            style={{ color: entry.color }}
          >
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ background: entry.color }}
            />
            {entry.name}
          </span>
          <span className="font-medium text-text-dark">
            {`NPR ${entry.value.toLocaleString("en-IN")}`}
          </span>
        </div>
      ))}
    </div>
  );
}

export function IncomeExpenseChart() {
  const [period, setPeriod] = useState<Period>("monthly");

  // Data comes directly from src/data/incomeExpenseData.ts
  const data: ChartDataPoint[] = incomeExpenseData[period];

  return (
    <Card>
      <div className="mb-5 flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h2 className="text-lg font-semibold text-text-dark">
            Income vs Expense
          </h2>
          <p className="text-xs text-text-muted mt-0.5">Comparison by period</p>
        </div>
        {/* Pill toggle */}
        <div className="flex bg-gray-100 rounded-lg p-1 gap-0.5">
          {PERIODS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setPeriod(value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                period === value
                  ? "bg-white text-primary shadow-sm"
                  : "text-text-muted hover:text-text-dark"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        {/*
          CartesianGrid is always rendered before bars in Recharts SVG output,
          so horizontal lines naturally sit behind the bars — no z-index tricks needed.
          No labels on the grid lines; the YAxis ticks serve as the scale reference.
        */}
        <BarChart data={data} barCategoryGap="30%" barGap={4}>
          <CartesianGrid
            stroke="#E5E7EB"
            strokeWidth={1}
            strokeDasharray="0"
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: "#4B5563" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatNPR}
            tick={{ fontSize: 11, fill: "#4B5563" }}
            axisLine={false}
            tickLine={false}
            width={72}
            tickCount={5}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#F9FAFB" }} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
          />
          <Bar
            dataKey="income"
            name="Income"
            fill="#22C55E"
            radius={[4, 4, 0, 0]}
          >
            {data.map((_, i) => (
              <Cell key={i} fill="#22C55E" fillOpacity={0.9} />
            ))}
          </Bar>
          <Bar
            dataKey="expense"
            name="Expense"
            fill="#EF4444"
            radius={[4, 4, 0, 0]}
          >
            {data.map((_, i) => (
              <Cell key={i} fill="#EF4444" fillOpacity={0.9} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
