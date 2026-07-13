"use client";

import { useState, useCallback } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { cashFlowData } from "@/data/cashFlowData";

/* ─── constants ───────────────────────────────────────────────── */
const C_INCOME = "#22C55E";
const C_EXPENSE = "#EF4444";
const C_PROFIT = "#6366F1";

type SeriesKey = "income" | "expense" | "profit";

function fmtLakh(v: number): string {
  if (v === 0) return "0";
  const abs = Math.abs(v);
  const sign = v < 0 ? "-" : "";
  if (abs >= 100000) return `${sign}${(abs / 100000).toFixed(1)}L`;
  if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(0)}K`;
  return `${sign}${abs}`;
}

/* ─── custom tooltip ──────────────────────────────────────────── */
interface TooltipEntry {
  name: string;
  value: number;
  color: string;
}

function CashTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  const income = payload.find((p) => p.name === "Income")?.value ?? 0;
  const expense = payload.find((p) => p.name === "Expense")?.value ?? 0;
  const profit = payload.find((p) => p.name === "Profit")?.value ?? 0;
  const margin = income > 0 ? ((profit / income) * 100).toFixed(1) : "—";

  return (
    <div
      className="rounded-2xl bg-white px-5 py-4 text-sm"
      style={{
        boxShadow:
          "0 4px 6px -1px rgba(0,0,0,0.07), 0 10px 24px -4px rgba(0,0,0,0.10)",
        minWidth: 200,
      }}
    >
      <p className="font-bold text-text-dark mb-3 text-[13px]">{label}</p>

      {[
        { label: "Income", value: income, color: C_INCOME },
        { label: "Expense", value: expense, color: C_EXPENSE },
        { label: "Profit", value: profit, color: C_PROFIT },
      ].map(({ label: l, value, color }) => (
        <div key={l} className="flex items-center justify-between gap-6 py-0.5">
          <span className="flex items-center gap-2" style={{ color }}>
            <span
              className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
              style={{ background: color }}
            />
            <span className="text-text-muted font-normal">{l}</span>
          </span>
          <span
            className="font-semibold tabular-nums text-text-dark"
            style={{ color: value < 0 ? C_EXPENSE : undefined }}
          >
            NPR {value.toLocaleString("en-IN")}
          </span>
        </div>
      ))}

      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-text-muted">Net margin</span>
        <span
          className="text-xs font-semibold tabular-nums"
          style={{ color: parseFloat(margin) < 0 ? C_EXPENSE : C_PROFIT }}
        >
          {margin}%
        </span>
      </div>
    </div>
  );
}

/* ─── custom legend ───────────────────────────────────────────── */
interface LegendPayloadItem {
  value: string;
  color: string;
}

function CashLegend({
  payload,
  hoveredSeries,
  onHover,
}: {
  payload?: LegendPayloadItem[];
  hoveredSeries: SeriesKey | null;
  onHover: (key: SeriesKey | null) => void;
}) {
  if (!payload) return null;
  const ORDER: SeriesKey[] = ["income", "expense", "profit"];
  const sorted = [...(payload ?? [])].sort(
    (a, b) =>
      ORDER.indexOf(a.value.toLowerCase() as SeriesKey) -
      ORDER.indexOf(b.value.toLowerCase() as SeriesKey),
  );
  return (
    <div className="flex items-center justify-center gap-7 pt-3">
      {sorted.map((item) => {
        const key = item.value.toLowerCase() as SeriesKey;
        const dimmed = hoveredSeries !== null && hoveredSeries !== key;
        return (
          <button
            key={key}
            onMouseEnter={() => onHover(key)}
            onMouseLeave={() => onHover(null)}
            className="flex items-center gap-2 transition-opacity duration-200"
            style={{ opacity: dimmed ? 0.35 : 1 }}
          >
            <span
              className="rounded-full shrink-0"
              style={{ width: 11, height: 11, background: item.color }}
            />
            <span className="text-xs font-medium text-text-muted">
              {item.value}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ─── main component ──────────────────────────────────────────── */
export function CashFlowChart() {
  const [hoveredSeries, setHoveredSeries] = useState<SeriesKey | null>(null);
  const currentYear = new Date().getFullYear();

  const opacity = useCallback(
    (key: SeriesKey) =>
      hoveredSeries === null ? 1 : hoveredSeries === key ? 1 : 0.25,
    [hoveredSeries],
  );

  const strokeWidth = useCallback(
    (key: SeriesKey) => {
      if (key === "profit") return hoveredSeries === "profit" ? 3.5 : 3;
      return hoveredSeries === key ? 4.5 : 3;
    },
    [hoveredSeries],
  );

  return (
    <Card>
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-text-dark">
          Monthly Cash Flow
        </h2>
        <p className="text-xs text-text-muted mt-0.5">
          {currentYear} · Income, Expense & Profit
        </p>
      </div>

      <ResponsiveContainer width="100%" height={340}>
        <ComposedChart
          data={cashFlowData}
          margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
        >
          <defs>
            {/* Income fill */}
            <linearGradient id="cfIncomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C_INCOME} stopOpacity={0.12} />
              <stop offset="100%" stopColor={C_INCOME} stopOpacity={0} />
            </linearGradient>
            {/* Expense fill */}
            <linearGradient id="cfExpenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C_EXPENSE} stopOpacity={0.1} />
              <stop offset="100%" stopColor={C_EXPENSE} stopOpacity={0} />
            </linearGradient>
            {/* Profit fill (indigo, tinted) */}
            <linearGradient id="cfProfitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C_PROFIT} stopOpacity={0.13} />
              <stop offset="100%" stopColor={C_PROFIT} stopOpacity={0} />
            </linearGradient>
            {/* Glow filter for active series */}
            <filter
              id="glowIncome"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter
              id="glowExpense"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter
              id="glowProfit"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <CartesianGrid
            stroke="#F3F4F6"
            strokeDasharray="0"
            vertical={false}
          />

          {/* Zero baseline for profit secondary axis */}
          <ReferenceLine
            yAxisId="profit"
            y={0}
            stroke="#E0E7FF"
            strokeDasharray="4 2"
            strokeWidth={1}
          />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
          />

          {/* Primary Y-axis — Income / Expense in lakhs */}
          <YAxis
            yAxisId="main"
            orientation="left"
            tickFormatter={fmtLakh}
            ticks={[0, 250000, 500000, 750000]}
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
            width={52}
          />

          {/* Secondary Y-axis — Profit, minimal, right side */}
          <YAxis
            yAxisId="profit"
            orientation="right"
            tickFormatter={fmtLakh}
            tickCount={3}
            tick={{ fontSize: 10, fill: "#A5B4FC" }}
            axisLine={false}
            tickLine={false}
            width={44}
          />

          <Tooltip
            content={<CashTooltip />}
            cursor={{
              stroke: "#D1D5DB",
              strokeWidth: 1,
              strokeDasharray: "4 2",
            }}
          />

          <Legend
            content={(props) => (
              <CashLegend
                payload={props.payload as LegendPayloadItem[]}
                hoveredSeries={hoveredSeries}
                onHover={setHoveredSeries}
              />
            )}
          />

          {/* ── Profit area — behind, secondary axis, indigo ── */}
          <Area
            yAxisId="profit"
            type="monotone"
            dataKey="profit"
            name="Profit"
            stroke={C_PROFIT}
            strokeWidth={strokeWidth("profit")}
            strokeDasharray="6 3"
            fill="url(#cfProfitGrad)"
            dot={false}
            activeDot={{
              r: 5,
              strokeWidth: 0,
              fill: C_PROFIT,
              style: {
                filter:
                  hoveredSeries === "profit" ? "url(#glowProfit)" : "none",
              },
            }}
            style={{
              opacity: opacity("profit"),
              transition: "opacity 200ms ease, stroke-width 200ms ease",
              filter: hoveredSeries === "profit" ? "url(#glowProfit)" : "none",
            }}
            isAnimationActive
            animationDuration={900}
            animationBegin={240}
          />

          {/* ── Expense area — primary axis ── */}
          <Area
            yAxisId="main"
            type="monotone"
            dataKey="expense"
            name="Expense"
            stroke={C_EXPENSE}
            strokeWidth={strokeWidth("expense")}
            fill="url(#cfExpenseGrad)"
            dot={false}
            activeDot={{
              r: 5,
              strokeWidth: 0,
              fill: C_EXPENSE,
              style: {
                filter:
                  hoveredSeries === "expense" ? "url(#glowExpense)" : "none",
              },
            }}
            style={{
              opacity: opacity("expense"),
              transition: "opacity 200ms ease, stroke-width 200ms ease",
              filter:
                hoveredSeries === "expense" ? "url(#glowExpense)" : "none",
            }}
            isAnimationActive
            animationDuration={900}
            animationBegin={120}
          />

          {/* ── Income area — primary axis, on top ── */}
          <Area
            yAxisId="main"
            type="monotone"
            dataKey="income"
            name="Income"
            stroke={C_INCOME}
            strokeWidth={strokeWidth("income")}
            fill="url(#cfIncomeGrad)"
            dot={false}
            activeDot={{
              r: 5,
              strokeWidth: 0,
              fill: C_INCOME,
              style: {
                filter:
                  hoveredSeries === "income" ? "url(#glowIncome)" : "none",
              },
            }}
            style={{
              opacity: opacity("income"),
              transition: "opacity 200ms ease, stroke-width 200ms ease",
              filter: hoveredSeries === "income" ? "url(#glowIncome)" : "none",
            }}
            isAnimationActive
            animationDuration={900}
            animationBegin={0}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  );
}
