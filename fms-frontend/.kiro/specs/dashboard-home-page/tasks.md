# Implementation Plan: Dashboard Home Page

## Overview

Implement the fully functional dashboard home page for the Digital Pathshala FMS by:

1. Installing `recharts` and `fast-check` dependencies
2. Creating TypeScript type definitions for transactions and reminders
3. Building mock data modules with seeded data and async helpers
4. Building six focused dashboard widget components using Recharts
5. Replacing the placeholder `(accountant)/page.tsx` with the full `DashboardPage`
6. Writing property-based tests (fast-check) and unit/component tests (@testing-library/react)

All dashboard data flows exclusively through local mock helpers — no Redux, no real HTTP.

---

## Tasks

- [x] 1. Install dependencies and set up testing framework
  - [x] 1.1 Install `recharts` as a production dependency and `fast-check` as a dev dependency
    - Run `npm install recharts` and `npm install --save-dev fast-check`
    - Verify both packages appear in `package.json` under the correct sections
    - _Requirements: 12.5_

  - [x] 1.2 Install and configure testing framework (Vitest + @testing-library/react)
    - Run `npm install --save-dev vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom`
    - Create `vitest.config.ts` at the project root configured for jsdom environment and `@testing-library/jest-dom` setup
    - Create `src/test/setup.ts` that imports `@testing-library/jest-dom`
    - Add a `"test": "vitest --run"` script to `package.json`
    - _Requirements: 12.1_

- [x] 2. Define TypeScript type files
  - [x] 2.1 Create `src/types/transaction.ts` with all transaction-related interfaces
    - Export `TransactionType`, `Transaction`, `KPIPeriodData`, `KPIData`, `ChartDataPoint`, `CategoryBreakdownItem`, `MonthlyCashFlowItem` exactly as specified in the design
    - _Requirements: 1.2, 1.5, 1.6, 1.7, 1.8, 1.9_

  - [x] 2.2 Create `src/types/reminder.ts` with all reminder-related interfaces
    - Export `ReminderPriority`, `ReminderStatus`, `Reminder` exactly as specified in the design
    - _Requirements: 2.2_

- [x] 3. Implement mock transaction data and helpers
  - [x] 3.1 Create `src/mocks/transactions.ts` — seed data
    - Export `INCOME_CATEGORIES` (readonly string array, 15 categories from Req 1.3)
    - Export `EXPENSE_CATEGORIES` (readonly string array, 30 categories from Req 1.4)
    - Export `SEEDED_TRANSACTIONS`: 80–100 `Transaction` objects, each with a unique `id`, `type` in `['income','expense']`, `date` (ISO string within last 12 calendar months), `amount` between 500 and 150,000, `categoryName` from the matching category list, and a `description`
    - Include the internal `delay()` helper: `new Promise<void>((r) => setTimeout(r, 200 + Math.random() * 200))`
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

  - [x] 3.2 Add the five async helper functions to `src/mocks/transactions.ts`
    - `getKPIs()`: groups `SEEDED_TRANSACTIONS` by today / this week / this month / this year and returns `KPIData` after delay
    - `getChartData(period)`: groups by `'daily'|'weekly'|'monthly'|'yearly'`; resolves to `[]` for unknown period values (no throw)
    - `getCategoryBreakdown(type)`: filters by type, aggregates by `categoryName`, computes `percent` so all values sum to 100
    - `getMonthlyCashFlow(year)`: returns exactly 12 `MonthlyCashFlowItem` objects for every month of the given year, each with `profit = income - expense`
    - `getRecentTransactions()`: returns the 20 most recent transactions sorted by `date` descending
    - Each function awaits the internal `delay()` before resolving
    - _Requirements: 1.5, 1.6, 1.7, 1.8, 1.9, 1.10_

  - [ ]\* 3.3 Write property-based tests for transaction mock helpers
    - **Property 1: Transaction field invariants** — `fc.constantFrom(...SEEDED_TRANSACTIONS)`: assert unique ids, valid type, date within 12 months, amount 500–150000, categoryName in correct list
    - **Property 3: Chart data profit invariant** — `fc.constantFrom('daily','weekly','monthly','yearly')`: assert every `ChartDataPoint` satisfies `profit === income - expense`
    - **Property 4: Monthly cash flow completeness and profit invariant** — `fc.integer({min:2020, max:2030})`: assert exactly 12 items returned and every item satisfies `profit === income - expense`
    - **Property 5: Category breakdown percentages sum to 100** — `fc.constantFrom('income','expense')`: assert `sum(percent)` is within ±0.01 of 100
    - **Property 6: Recent transactions count and ordering** — single call, assert array length === 20 and every adjacent pair satisfies `a.date >= b.date`
    - Tag each test: `// Feature: dashboard-home-page, Property N: <title>`
    - _Requirements: 1.1, 1.6, 1.7, 1.8, 1.9_

- [x] 4. Implement mock reminder data and helpers
  - [x] 4.1 Create `src/mocks/reminders.ts` — seed data and helper
    - Export `SEEDED_REMINDERS`: 5–6 `Reminder` objects, each with unique `id`, non-empty `title`, `reminderDate` (ISO date string), `priority` in `['LOW','MEDIUM','HIGH']`, `status` in `['PENDING','COMPLETED']`
    - Include at least 2 reminders with `reminderDate` within the next 7 calendar days and `status === 'PENDING'`
    - Reuse the same `delay()` pattern
    - `getUpcomingReminders()`: filters for `status === 'PENDING'` AND `reminderDate` within next 7 days, sorts by `reminderDate` ascending then `priority` descending (HIGH → MEDIUM → LOW), returns after delay
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [ ]\* 4.2 Write property-based tests for reminder mock helpers
    - **Property 2: Reminder field invariants** — `fc.constantFrom(...SEEDED_REMINDERS)`: assert unique ids, non-empty title, valid ISO date string, priority in `['LOW','MEDIUM','HIGH']`, status in `['PENDING','COMPLETED']`
    - **Property 7: Upcoming reminders filter and sort** — call `getUpcomingReminders()` and assert every item is PENDING, every `reminderDate` is within next 7 days, and the array is sorted ascending by date with HIGH before MEDIUM before LOW on equal dates
    - Tag each test: `// Feature: dashboard-home-page, Property N: <title>`
    - _Requirements: 2.2, 2.4_

- [x] 5. Checkpoint — Verify mock layer
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Implement KPICard component
  - [x] 6.1 Create `src/components/dashboard/KPICard.tsx`
    - Accept `label: string`, `amount: number`, `variant: 'income' | 'expense' | 'profit'` props
    - Format amount as `NPR X,XXX` using `amount.toLocaleString('en-IN')` prefixed with `"NPR "`
    - Apply `text-accent` when `variant === 'profit' && amount >= 0`, `text-danger` when `variant === 'profit' && amount < 0`, `text-text-dark` for income and expense variants regardless of sign
    - Wrap content in the existing `<Card>` primitive from `@/components/ui/Card`
    - _Requirements: 3.3, 12.3_

  - [ ]\* 6.2 Write property-based test for KPICard profit variant color logic
    - **Property 8: KPICard profit variant color logic**
    - Use `fc.integer()` for amount and `fc.constantFrom('income','expense','profit')` for variant
    - Assert: profit variant with amount ≥ 0 renders `text-accent`; profit variant with amount < 0 renders `text-danger`; income and expense variants always render `text-text-dark`
    - _Requirements: 3.3, 12.3_

  - [ ]\* 6.3 Write unit tests for KPICard
    - Test all three variants (income, expense, profit positive, profit negative)
    - Test amount formatting (e.g. 150000 → "NPR 1,50,000", 500 → "NPR 500")
    - _Requirements: 3.3, 12.3_

- [x] 7. Implement IncomeExpenseChart component
  - [x] 7.1 Create `src/components/dashboard/IncomeExpenseChart.tsx`
    - `"use client"` directive; no props — fully self-contained
    - State: `period` (default `'monthly'`), `data: ChartDataPoint[]`, `loading: boolean`
    - `useEffect` with `period` in the dependency array: calls `getChartData(period)`, uses the cancellation pattern from the design (`cancelled` flag)
    - Render a period toggle (four buttons: Daily, Weekly, Monthly, Yearly) using the existing `<Button>` primitive where appropriate; highlight the active period
    - While loading: render `animate-pulse bg-gray-200 rounded` skeleton at `h-[300px]`
    - Chart: `ResponsiveContainer` → `BarChart` with `CartesianGrid`, `XAxis` (`dataKey="label"`), `YAxis`, `Tooltip`, `Legend`, two `<Bar>` elements (income `fill="#22C55E"`, expense `fill="#EF4444"`)
    - Wrap in `<Card>`
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 12.2_

- [x] 8. Implement CategoryDonutChart component
  - [x] 8.1 Create `src/components/dashboard/CategoryDonutChart.tsx`
    - `"use client"` directive; accept `type: 'income' | 'expense'` and `title: string` props
    - State: `data: CategoryBreakdownItem[]`, `loading: boolean`
    - `useEffect` with `type` in the dependency array: calls `getCategoryBreakdown(type)`, uses cancellation pattern
    - While loading: render skeleton at `h-[300px]`
    - Define module-level `DONUT_COLORS` constant array of 10 distinct hex colours
    - Chart: `ResponsiveContainer` → `PieChart` → `Pie` (`dataKey="amount"`, `nameKey="category"`, `innerRadius={60}`, `outerRadius={100}`) with `<Cell>` per slice, `Tooltip` (formatter: `NPR X,XXX`), `Legend`
    - Wrap in `<Card>` with title displayed above the chart
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 12.4_

- [x] 9. Implement CashFlowChart component
  - [x] 9.1 Create `src/components/dashboard/CashFlowChart.tsx`
    - `"use client"` directive; no props — fetches `new Date().getFullYear()` internally
    - State: `data: MonthlyCashFlowItem[]`, `loading: boolean`
    - `useEffect` (empty deps): calls `getMonthlyCashFlow(year)`, uses cancellation pattern
    - While loading: render skeleton at `h-[300px]`
    - Chart: `ResponsiveContainer` → `LineChart` with `CartesianGrid`, `XAxis` (`dataKey="month"`), `YAxis`, `Tooltip`, `Legend`, three `<Line>` elements (income `stroke="#22C55E"`, expense `stroke="#EF4444"`, profit `stroke="#0F5132"`, all `dot={false}`)
    - Wrap in `<Card>`
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [x] 10. Implement RecentTransactions component
  - [x] 10.1 Create `src/components/dashboard/RecentTransactions.tsx`
    - `"use client"` directive; no props
    - State: `data: Transaction[]`, `loading: boolean`
    - `useEffect` (empty deps): calls `getRecentTransactions()`, uses cancellation pattern
    - While loading: render skeleton rows (e.g. 5 skeleton rows at `h-8`)
    - For each transaction: render date (formatted as `dd MMM yyyy`), `categoryName`, amount as `NPR X,XXX` in `text-accent` for income or `text-danger` for expense, and a type badge (`bg-accent/10 text-accent` labelled "Income" or `bg-danger/10 text-danger` labelled "Expense")
    - Wrap in `<Card>` with a section heading
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 12.2_

  - [ ]\* 10.2 Write property-based test for transaction list type rendering
    - **Property 9: Transaction list type rendering**
    - Use `fc.record({...})` to generate arbitrary `Transaction` objects with `type` in `['income','expense']`
    - Render `RecentTransactions` with mocked `getRecentTransactions` returning the generated transaction, assert amount class and badge text match `type`
    - _Requirements: 8.4, 8.5, 8.6, 8.7_

  - [ ]\* 10.3 Write unit tests for RecentTransactions
    - Test loading skeleton is shown initially
    - Test income row renders `text-accent` and "Income" badge
    - Test expense row renders `text-danger` and "Expense" badge
    - Mock `src/mocks/transactions` via `vi.mock()`
    - _Requirements: 8.2, 8.3, 8.4, 8.5, 8.6, 8.7_

- [x] 11. Implement UpcomingReminders component
  - [x] 11.1 Create `src/components/dashboard/UpcomingReminders.tsx`
    - `"use client"` directive; no props
    - State: `data: Reminder[]`, `loading: boolean`
    - `useEffect` (empty deps): calls `getUpcomingReminders()`, uses cancellation pattern
    - While loading: render skeleton rows
    - For each reminder: priority dot (`bg-danger` rounded-full for HIGH, `bg-amber-400` for MEDIUM, `bg-gray-400` for LOW), `title`, formatted `reminderDate`
    - When `data.length === 0` after load: render `<p>No upcoming reminders.</p>`
    - Wrap in `<Card>` with a section heading
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 12.2_

  - [ ] 11.2 Write property-based test for reminder priority dot color
    - **Property 10: Reminder priority dot color**
    - Use `fc.constantFrom('LOW','MEDIUM','HIGH')` for priority; render `UpcomingReminders` with a single mocked reminder of that priority; assert the priority dot has the correct color class
    - Mock `src/mocks/reminders` via `vi.mock()`
    - _Requirements: 9.4, 9.5, 9.6_

  - [ ]\* 11.3 Write unit tests for UpcomingReminders
    - Test loading skeleton is shown initially
    - Test HIGH/MEDIUM/LOW priority dot colours
    - Test empty-state message
    - _Requirements: 9.2, 9.3, 9.4, 9.5, 9.6, 9.7_

- [x] 12. Checkpoint — Verify all component tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 13. Assemble DashboardPage
  - [x] 13.1 Replace `src/app/(accountant)/page.tsx` with the full `DashboardPage` Client Component
    - Add `"use client"` directive
    - Import all six dashboard components from `@/components/dashboard/`
    - Header section: `<h1>Dashboard</h1>` and today's date formatted as `"Monday, 14 July 2025"` using `toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' })`
    - KPI grid: call `getKPIs()` with `useState`/`useEffect` and cancellation pattern; while loading show 12 skeleton cards; when resolved render 12 `<KPICard>` components in a `grid grid-cols-1 md:grid-cols-4 gap-4` (3 rows × 4 columns: Income / Expense / Net Profit per period)
    - Charts grid: `grid grid-cols-1 md:grid-cols-2 gap-6` containing `<IncomeExpenseChart />`, `<CategoryDonutChart type="income" title="Income by Category" />`, `<CategoryDonutChart type="expense" title="Expense by Category" />`, `<CashFlowChart />`
    - Bottom row: `grid grid-cols-1 md:grid-cols-2 gap-6` containing `<RecentTransactions />` and `<UpcomingReminders />`
    - Outer wrapper: `<div className="min-h-screen bg-background p-6 space-y-8">`
    - _Requirements: 3.1, 3.2, 3.4, 7.1, 7.2, 10.1, 10.2, 11.1, 11.2, 12.1, 12.2_

  - [ ]\* 13.2 Write unit tests for DashboardPage header
    - Test that heading "Dashboard" is rendered
    - Test that today's formatted date string is rendered
    - Mock all six dashboard components as passthrough stubs
    - _Requirements: 10.1, 10.2_

- [x] 14. Final checkpoint — Full integration
  - Ensure all tests pass, ask the user if questions arise.

---

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP.
- All `useEffect` data fetching must use the `cancelled` flag pattern from the design to prevent state updates on unmounted components.
- Chart components that use `ResponsiveContainer` must mock it in tests (replace with a `<div>` passthrough) because jsdom has no layout engine.
- Mock `src/mocks/transactions` and `src/mocks/reminders` in component tests via `vi.mock()` to control data and eliminate delays.
- `recharts` must be the only charting library — do not introduce alternatives.
- All monetary amounts must be formatted with `toLocaleString('en-IN')` prefixed with `"NPR "`.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2"] },
    { "id": 1, "tasks": ["2.1", "2.2"] },
    { "id": 2, "tasks": ["3.1", "4.1"] },
    { "id": 3, "tasks": ["3.2", "4.2"] },
    { "id": 4, "tasks": ["3.3", "6.1"] },
    { "id": 5, "tasks": ["6.2", "6.3", "7.1", "8.1", "9.1", "10.1", "11.1"] },
    { "id": 6, "tasks": ["10.2", "10.3", "11.2", "11.3"] },
    { "id": 7, "tasks": ["13.1"] },
    { "id": 8, "tasks": ["13.2"] }
  ]
}
```
