# Design Document — Dashboard Home Page

## Overview

The Dashboard Home Page replaces the placeholder `(accountant)/page.tsx` with a fully functional, read-only financial dashboard for the Digital Pathshala Finance Management System. All data is sourced from local mock helpers that simulate realistic 200–400 ms network latency. The page is a **Client Component** (`"use client"`) because every widget manages its own async data lifecycle via `useState`/`useEffect`.

The design follows the existing project conventions:

- Next.js 14 App Router, `(accountant)` route group, guarded by `layout.tsx`
- TypeScript strict mode, Tailwind CSS 3 utility classes, brand palette from `tailwind.config.ts`
- Existing UI primitives (`Card`, `Button`) reused where appropriate
- No Redux for dashboard data — local component state only
- `recharts` installed as the sole charting library

---

## Architecture

### Component Tree

```
(accountant)/page.tsx                  ← DashboardPage (Client Component)
│
├── Header section (inline JSX)
│   ├── <h1>Dashboard</h1>
│   └── <p>formatted date</p>
│
├── KPI grid (4 × 3)
│   └── KPICard × 12                  ← pure presentational
│       (loading skeleton when data pending)
│
├── Charts grid (2 × 2)
│   ├── IncomeExpenseChart             ← Client Component, owns period toggle state
│   ├── CategoryDonutChart type="income"  ← Client Component
│   ├── CategoryDonutChart type="expense" ← Client Component
│   └── CashFlowChart                 ← Client Component
│
└── Bottom row (2 columns on md+)
    ├── RecentTransactions             ← Client Component
    └── UpcomingReminders              ← Client Component
```

### Data Flow

```
Mock helpers (src/mocks/)
    transactions.ts  →  getKPIs()
                     →  getChartData(period)
                     →  getCategoryBreakdown(type)
                     →  getMonthlyCashFlow(year)
                     →  getRecentTransactions()
    reminders.ts     →  getUpcomingReminders()
         │
         │  Promise<T>  (200–400 ms fake delay)
         ▼
Each widget component
    useEffect → calls mock helper → setState(data)
    useState  → loading / error / data
         │
         ▼
    renders loading skeleton OR actual UI
```

No data crosses component boundaries. Each widget is fully self-contained.

### File Structure

```
src/
├── types/
│   ├── auth.ts                       (existing)
│   ├── transaction.ts                (NEW)
│   └── reminder.ts                   (NEW)
│
├── mocks/
│   ├── api.ts                        (existing — login/logout)
│   ├── users.ts                      (existing)
│   ├── transactions.ts               (NEW — seed data + helpers)
│   └── reminders.ts                  (NEW — seed data + helpers)
│
├── components/
│   ├── ui/                           (existing)
│   └── dashboard/                    (NEW directory)
│       ├── KPICard.tsx
│       ├── IncomeExpenseChart.tsx
│       ├── CategoryDonutChart.tsx
│       ├── CashFlowChart.tsx
│       ├── RecentTransactions.tsx
│       └── UpcomingReminders.tsx
│
└── app/
    └── (accountant)/
        ├── layout.tsx                (existing — auth guard)
        └── page.tsx                  (REPLACED — full dashboard)
```

---

## Components and Interfaces

### KPICard

```tsx
// Pure presentational — no data fetching
interface KPICardProps {
  label: string; // e.g. "Today — Income"
  amount: number; // raw NPR value
  variant: "income" | "expense" | "profit";
}

export function KPICard({ label, amount, variant }: KPICardProps): JSX.Element;
```

Rendering rules:

- Amount formatted as `NPR X,XXX` using `toLocaleString('en-IN')`
- `variant='profit'`: amount text `text-accent` when `amount >= 0`, `text-danger` when `amount < 0`
- `variant='income'` / `variant='expense'`: neutral `text-text-dark`
- Wraps the existing `<Card>` primitive

### IncomeExpenseChart

```tsx
// Manages its own period toggle state and chart data
type Period = "daily" | "weekly" | "monthly" | "yearly";

interface ChartDataPoint {
  label: string;
  income: number;
  expense: number;
  profit: number;
}

// Props: none — fully self-contained
export function IncomeExpenseChart(): JSX.Element;
```

Internal state:

```ts
const [period, setPeriod] = useState<Period>("monthly");
const [data, setData] = useState<ChartDataPoint[]>([]);
const [loading, setLoading] = useState(true);
```

Recharts usage:

```tsx
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="label" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="income" fill="#22C55E" name="Income" />
    <Bar dataKey="expense" fill="#EF4444" name="Expense" />
  </BarChart>
</ResponsiveContainer>
```

### CategoryDonutChart

```tsx
interface CategoryDataPoint {
  category: string;
  amount: number;
  percent: number;
}

interface CategoryDonutChartProps {
  type: "income" | "expense";
  title: string; // e.g. "Income by Category"
}

export function CategoryDonutChart({
  type,
  title,
}: CategoryDonutChartProps): JSX.Element;
```

Recharts usage:

```tsx
<ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie
      data={data}
      dataKey="amount"
      nameKey="category"
      innerRadius={60}
      outerRadius={100}
    >
      {data.map((_, index) => (
        <Cell key={index} fill={DONUT_COLORS[index % DONUT_COLORS.length]} />
      ))}
    </Pie>
    <Tooltip
      formatter={(value: number) => `NPR ${value.toLocaleString("en-IN")}`}
    />
    <Legend />
  </PieChart>
</ResponsiveContainer>
```

`DONUT_COLORS` is a module-level constant array of 10 distinct hex colours.

### CashFlowChart

```tsx
interface CashFlowDataPoint {
  month: string; // e.g. "Jan", "Feb"
  income: number;
  expense: number;
  profit: number;
}

// Props: none — fetches current year internally
export function CashFlowChart(): JSX.Element;
```

Recharts usage:

```tsx
<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line dataKey="income" stroke="#22C55E" name="Income" dot={false} />
    <Line dataKey="expense" stroke="#EF4444" name="Expense" dot={false} />
    <Line dataKey="profit" stroke="#0F5132" name="Profit" dot={false} />
  </LineChart>
</ResponsiveContainer>
```

### RecentTransactions

```tsx
// Props: none — calls getRecentTransactions() internally
export function RecentTransactions(): JSX.Element;
```

Row rendering: date (formatted `dd MMM yyyy`), `categoryName`, `NPR X,XXX` (green for income, red for expense), type badge (`bg-accent/10 text-accent` or `bg-danger/10 text-danger`).

### UpcomingReminders

```tsx
// Props: none — calls getUpcomingReminders() internally
export function UpcomingReminders(): JSX.Element;
```

Row rendering: priority indicator dot (red / amber / gray), `title`, formatted `reminderDate`. Empty state shows `<p>No upcoming reminders.</p>`.

---

## Data Models

### Transaction

```ts
// src/types/transaction.ts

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
```

### Reminder

```ts
// src/types/reminder.ts

export type ReminderPriority = "LOW" | "MEDIUM" | "HIGH";
export type ReminderStatus = "PENDING" | "COMPLETED";

export interface Reminder {
  id: string;
  title: string;
  reminderDate: string; // ISO date string, e.g. "2025-07-18"
  priority: ReminderPriority;
  status: ReminderStatus;
}
```

### Mock API function signatures

```ts
// src/mocks/transactions.ts
export const SEEDED_TRANSACTIONS: Transaction[];
export const INCOME_CATEGORIES: readonly string[];
export const EXPENSE_CATEGORIES: readonly string[];

export async function getKPIs(): Promise<KPIData>;
export async function getChartData(period: string): Promise<ChartDataPoint[]>;
export async function getCategoryBreakdown(
  type: TransactionType,
): Promise<CategoryBreakdownItem[]>;
export async function getMonthlyCashFlow(
  year: number,
): Promise<MonthlyCashFlowItem[]>;
export async function getRecentTransactions(): Promise<Transaction[]>;

// src/mocks/reminders.ts
export const SEEDED_REMINDERS: Reminder[];

export async function getUpcomingReminders(): Promise<Reminder[]>;
```

### Simulated delay helper (used internally in both mock files)

```ts
const delay = () =>
  new Promise<void>((r) => setTimeout(r, 200 + Math.random() * 200));
```

---

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees._

### Property 1: Transaction field invariants

_For any_ `Transaction` in `SEEDED_TRANSACTIONS`, the record must have a `id` that is unique across all records, a `type` in `['income', 'expense']`, a `date` that is a valid ISO string within the last 12 calendar months, an `amount` between 500 and 150,000 inclusive, and a `categoryName` that belongs to the appropriate category list for its `type`.

**Validates: Requirements 1.1, 1.2**

---

### Property 2: Reminder field invariants

_For any_ `Reminder` in `SEEDED_REMINDERS`, the record must have a unique `id`, a non-empty `title`, a `reminderDate` that is a valid ISO date string, a `priority` in `['LOW', 'MEDIUM', 'HIGH']`, and a `status` in `['PENDING', 'COMPLETED']`.

**Validates: Requirements 2.2**

---

### Property 3: Chart data profit invariant

_For any_ valid period string in `['daily', 'weekly', 'monthly', 'yearly']`, every item returned by `getChartData(period)` must satisfy `profit === income - expense`.

**Validates: Requirements 1.6**

---

### Property 4: Monthly cash flow completeness and profit invariant

_For any_ calendar year number, `getMonthlyCashFlow(year)` must return an array of exactly 12 items, and for every item, `profit === income - expense` must hold.

**Validates: Requirements 1.8**

---

### Property 5: Category breakdown percentages sum to 100

_For any_ `type` in `['income', 'expense']`, the sum of all `percent` values returned by `getCategoryBreakdown(type)` must equal 100 (within floating-point tolerance of ±0.01).

**Validates: Requirements 1.7**

---

### Property 6: Recent transactions count and ordering

_For any_ call to `getRecentTransactions()`, the returned array must contain exactly 20 items, and for every adjacent pair `(a, b)` in the array, `a.date >= b.date` must hold (sorted descending by date).

**Validates: Requirements 1.9**

---

### Property 7: Upcoming reminders filter and sort

_For any_ call to `getUpcomingReminders()`, every returned item must satisfy: `status === 'PENDING'` AND `reminderDate` falls within the next 7 calendar days. The result must be sorted by `reminderDate` ascending, with ties broken by priority descending (`HIGH` before `MEDIUM` before `LOW`).

**Validates: Requirements 2.4**

---

### Property 8: KPICard profit variant color logic

_For any_ `amount` value passed to `KPICard` with `variant='profit'`, the rendered amount text must use the accent-green class (`text-accent`) when `amount >= 0` and the danger-red class (`text-danger`) when `amount < 0`. Income and expense variants must always render with neutral text regardless of amount sign.

**Validates: Requirements 3.3, 12.3**

---

### Property 9: Transaction list type rendering

_For any_ `Transaction` rendered by `RecentTransactions`, the amount text color must be `text-accent` when `type === 'income'` and `text-danger` when `type === 'expense'`, and the badge text must be `"Income"` or `"Expense"` matching the transaction type.

**Validates: Requirements 8.3, 8.4, 8.5, 8.6, 8.7**

---

### Property 10: Reminder priority dot color

_For any_ `Reminder` rendered by `UpcomingReminders`, the priority dot color must be danger red when `priority === 'HIGH'`, amber when `priority === 'MEDIUM'`, and gray when `priority === 'LOW'`.

**Validates: Requirements 9.3, 9.4, 9.5, 9.6**

---

## Error Handling

### Mock API edge cases

- `getChartData` with an unsupported `period` value resolves to `[]` — no throw, no console.error.
- All mock helpers resolve (never reject) for the purposes of this feature; error UI is not required but widgets should handle a `catch` gracefully by logging to console and leaving the loading state cleared.

### Loading states

Every widget component follows this pattern:

```ts
const [loading, setLoading] = useState(true);
const [data, setData] = useState<T | null>(null);

useEffect(() => {
  let cancelled = false;
  setLoading(true);
  fetchFn()
    .then((result) => {
      if (!cancelled) {
        setData(result);
        setLoading(false);
      }
    })
    .catch(console.error)
    .finally(() => {
      if (!cancelled) setLoading(false);
    });
  return () => {
    cancelled = true;
  };
}, [deps]);
```

The `cancelled` flag prevents state updates on unmounted components. The `IncomeExpenseChart` includes `period` in the dependency array so re-fetches trigger on toggle.

### Loading skeleton

A loading skeleton is a `<div>` with `animate-pulse bg-gray-200 rounded` Tailwind classes at an appropriate height. It is rendered in place of the real content while `loading === true`.

---

## Testing Strategy

### Dual approach

**Unit / example-based tests** cover:

- Component rendering with specific props (KPICard variants, badge labels, empty states)
- Static set membership for category lists (Req 1.3, 1.4)
- Shape validation for mock API return values (Req 1.5, 2.1, 2.3)
- Loading state rendering and header content (Req 3.2, 10.1, 10.2)
- Snapshot tests for responsive layout (Req 7, 11)

**Property-based tests** (using [fast-check](https://github.com/dubzzz/fast-check)) cover the 10 correctness properties listed above. Each property test runs a minimum of 100 iterations.

### Property test configuration

Library: `fast-check` — the standard TypeScript property-based testing library. Install as a dev dependency alongside `vitest` or `jest`.

Each property test is tagged with a comment referencing the design property:

```ts
// Feature: dashboard-home-page, Property 1: Transaction field invariants
it("every seeded transaction satisfies field invariants", () => {
  fc.assert(
    fc.property(fc.constantFrom(...SEEDED_TRANSACTIONS), (tx) => {
      expect(["income", "expense"]).toContain(tx.type);
      expect(tx.amount).toBeGreaterThanOrEqual(500);
      expect(tx.amount).toBeLessThanOrEqual(150000);
      const cats =
        tx.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
      expect(cats).toContain(tx.categoryName);
    }),
    { numRuns: 100 },
  );
});
```

### Component testing notes

- Chart components (`IncomeExpenseChart`, `CategoryDonutChart`, `CashFlowChart`) should mock the recharts `ResponsiveContainer` in tests (it requires a DOM size to render); replace with a passthrough wrapper.
- Mock the `src/mocks/transactions` and `src/mocks/reminders` modules with `jest.mock()` / `vi.mock()` to control data and delay in component tests.
- For `KPICard`, `RecentTransactions`, and `UpcomingReminders`, use `@testing-library/react` to assert DOM output.

### Coverage targets

| Layer                                            | Target                                                |
| ------------------------------------------------ | ----------------------------------------------------- |
| Mock helpers (`transactions.ts`, `reminders.ts`) | 90 %+ line coverage                                   |
| `KPICard`                                        | 100 % branch coverage (all 3 variants, profit +/−)    |
| `RecentTransactions`                             | 100 % branch coverage (income / expense types)        |
| `UpcomingReminders`                              | 100 % branch coverage (all 3 priorities, empty state) |
| Chart components                                 | Smoke + snapshot                                      |
