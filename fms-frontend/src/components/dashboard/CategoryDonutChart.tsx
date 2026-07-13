"use client";

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Card } from "@/components/ui/Card";
import { incomeCategories, expenseCategories } from "@/data/categoryData";
import type { CategoryBreakdownItem } from "@/types/transaction";

interface CategoryDonutChartProps {
  type: "income" | "expense";
  title: string;
}

const DONUT_COLORS = [
  "#22C55E",
  "#3B82F6",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#06B6D4",
  "#F97316",
  "#EC4899",
  "#10B981",
  "#6366F1",
  "#84CC16",
  "#A855F7",
  "#14B8A6",
  "#F43F5E",
  "#0EA5E9",
];

function CustomLegend({
  data,
  colors,
}: {
  data: CategoryBreakdownItem[];
  colors: string[];
}) {
  const top = data.slice(0, 6);
  return (
    <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
      {top.map((item, i) => (
        <div key={item.category} className="flex items-center gap-1.5 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ background: colors[i % colors.length] }}
          />
          <span className="text-xs text-text-muted truncate">
            {item.category}
          </span>
          <span className="text-xs font-medium text-text-dark ml-auto shrink-0">
            {item.percent.toFixed(1)}%
          </span>
        </div>
      ))}
      {data.length > 6 && (
        <div className="flex items-center gap-1.5 col-span-2">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-300 shrink-0" />
          <span className="text-xs text-text-muted">
            +{data.length - 6} more
          </span>
        </div>
      )}
    </div>
  );
}

export function CategoryDonutChart({ type, title }: CategoryDonutChartProps) {
  // Data comes directly from src/data/categoryData.ts
  const data: CategoryBreakdownItem[] =
    type === "income" ? incomeCategories : expenseCategories;

  const total = data.reduce((s, d) => s + d.amount, 0);

  return (
    <Card>
      <div className="mb-1">
        <h3 className="text-base font-semibold text-text-dark">{title}</h3>
        <p className="text-xs text-text-muted mt-0.5">
          Total: NPR {total.toLocaleString("en-IN")}
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={105}
            strokeWidth={2}
            stroke="#fff"
            paddingAngle={2}
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={DONUT_COLORS[index % DONUT_COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) =>
              typeof value === "number"
                ? `NPR ${value.toLocaleString("en-IN")}`
                : String(value)
            }
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #F3F4F6",
              fontSize: 12,
              boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <CustomLegend data={data} colors={DONUT_COLORS} />
    </Card>
  );
}
