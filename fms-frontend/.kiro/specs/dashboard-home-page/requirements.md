# Requirements Document

## Introduction

The Dashboard Home Page feature replaces the placeholder `(accountant)/page.tsx` with a fully functional, read-only financial dashboard for the Digital Pathshala Finance Management System (FMS). The page presents key financial KPIs, interactive charts, a recent transactions list, and upcoming reminders — all driven by local mock data with simulated network delays. No backend integration is required; all data is sourced from mock helper functions in `src/mocks/`.

## Glossary

- **Dashboard**: The main landing page rendered at the `/` route inside the `(accountant)` route group.
- **KPI_Card**: A UI card component that displays a single financial metric (income, expense, or net profit) for a specific time period.
- **KPI_Period**: One of four time windows — Today, This Week, This Month, This Year.
- **Transaction**: A single financial record with fields `id`, `type` (`'income'` or `'expense'`), `date`, `amount`, `categoryName`, and `description`.
- **Reminder**: A scheduled notification with fields `id`, `title`, `reminderDate`, `priority` (`'LOW'|'MEDIUM'|'HIGH'`), and `status` (`'PENDING'|'COMPLETED'`).
- **Mock_API**: The collection of helper functions in `src/mocks/transactions.ts` and `src/mocks/reminders.ts` that return Promises with 200–400 ms simulated delays.
- **Chart**: A Recharts-based data visualisation component embedded in the dashboard.
- **Loading_State**: A visual placeholder (skeleton or "Loading…" text) rendered while a mock Promise is pending.
- **NPR**: Nepalese Rupee — the currency unit used for all monetary amounts.
- **Recharts**: The third-party charting library to be installed (`recharts`) for all visualisations.
- **Variant**: A styling classification on KPI_Card — `'income'` (neutral), `'expense'` (neutral), or `'profit'` (accent green when ≥ 0, danger red when < 0).

---

## Requirements

### Requirement 1: Mock Transaction Data

**User Story:** As a developer, I want a seeded mock transactions dataset, so that the dashboard can display realistic financial data without a backend.

#### Acceptance Criteria

1. THE `mocks/transactions.ts` module SHALL export an array of 80–100 `Transaction` objects covering the last 12 calendar months from the current date.
2. WHEN a `Transaction` object is created, THE `mocks/transactions.ts` module SHALL assign each record a unique `id`, a `type` of `'income'` or `'expense'`, a `date` (ISO string), an `amount` between 500 and 150,000 NPR, a `categoryName` from the approved income or expense category list, and a `description` string.
3. THE `mocks/transactions.ts` module SHALL include income categories: Fee Collection, Donations, Grants, Miscellaneous Income, Interest Income, Rental Income, Sales Revenue, Service Charges, Consultation Fees, Training Fees, Subscription Revenue, Event Revenue, Sponsorship Income, Refund Received, Other Income.
4. THE `mocks/transactions.ts` module SHALL include expense categories: Salaries, Rent, Utilities, Office Supplies, Travel, Equipment, Software Licenses, Marketing, Insurance, Maintenance, Training, Legal Fees, Accounting Fees, Taxes, Bank Charges, Communication, Fuel, Food & Beverages, Uniforms, Security, Printing, Internet, Subscriptions, Events, Donations Given, Research, Depreciation, Repairs, Consulting, Other Expenses.
5. WHEN `getKPIs()` is called, THE Mock_API SHALL return a Promise that resolves after 200–400 ms with an object containing `today`, `week`, `month`, and `year` keys, each holding `{ income, expense, profit }` computed from the seeded transactions.
6. WHEN `getChartData(period)` is called with a `period` of `'daily'`, `'weekly'`, `'monthly'`, or `'yearly'`, THE Mock_API SHALL return a Promise that resolves after 200–400 ms with an array of `{ label, income, expense, profit }` objects derived from the seeded transactions.
7. WHEN `getCategoryBreakdown(type)` is called with `type` of `'income'` or `'expense'`, THE Mock_API SHALL return a Promise that resolves after 200–400 ms with an array of `{ category, amount, percent }` objects, where `percent` values across all items sum to 100.
8. WHEN `getMonthlyCashFlow(year)` is called with a calendar year number, THE Mock_API SHALL return a Promise that resolves after 200–400 ms with an array of 12 objects `{ month, income, expense, profit }` for each month of that year.
9. WHEN `getRecentTransactions()` is called, THE Mock_API SHALL return a Promise that resolves after 200–400 ms with the 20 most recent `Transaction` objects sorted by `date` descending.
10. IF `getChartData` is called with an unsupported `period` value, THEN THE Mock_API SHALL return a resolved Promise with an empty array, without throwing an exception or logging an error.

### Requirement 2: Mock Reminder Data

**User Story:** As a developer, I want a seeded mock reminders dataset, so that the dashboard can show upcoming financial reminders without a backend.

#### Acceptance Criteria

1. THE `mocks/reminders.ts` module SHALL export an array of 5–6 `Reminder` objects.
2. WHEN a `Reminder` object is created, THE `mocks/reminders.ts` module SHALL assign each record a unique `id`, a non-empty `title` string, a `reminderDate` (ISO date string), a `priority` of `'LOW'`, `'MEDIUM'`, or `'HIGH'`, and a `status` of `'PENDING'` or `'COMPLETED'`.
3. THE `mocks/reminders.ts` module SHALL include at least 2 reminders with `reminderDate` falling within the next 7 calendar days from today.
4. WHEN `getUpcomingReminders()` is called, THE Mock_API SHALL return a Promise that resolves after 200–400 ms with only those `Reminder` objects whose `reminderDate` falls within the next 7 calendar days and whose `status` is `'PENDING'`, sorted by `reminderDate` ascending then by `priority` descending (HIGH before MEDIUM before LOW).

### Requirement 3: KPI Cards Display

**User Story:** As an accountant, I want to see income, expense, and net profit KPI cards for multiple time periods on the dashboard, so that I can quickly assess the organisation's financial health at a glance.

#### Acceptance Criteria

1. WHEN the Dashboard renders, THE Dashboard SHALL display 12 KPI_Card components arranged in a 4-column grid (one column per KPI_Period: Today, This Week, This Month, This Year) with 3 rows (Income, Expense, Net Profit).
2. WHEN the Dashboard is fetching KPI data, THE Dashboard SHALL render a Loading_State placeholder in place of each KPI_Card until the data resolves.
3. WHEN KPI data has resolved, THE KPI_Card SHALL display the `label` (period + metric name), the `amount` formatted as `NPR X,XXX` with comma separators, and colour the amount text using the `profit` Variant (accent green if `profit ≥ 0`, danger red if `profit < 0`) for Net Profit cards, and neutral styling for income and expense cards.
4. WHEN the viewport is below the `md` Tailwind breakpoint, THE Dashboard SHALL collapse the KPI grid to a single column.

### Requirement 4: Income vs Expense Bar Chart

**User Story:** As an accountant, I want to see a bar chart comparing income and expense over different time periods, so that I can identify financial trends.

#### Acceptance Criteria

1. WHEN the Dashboard renders, THE `IncomeExpenseChart` component SHALL display a Recharts `BarChart` with two grouped bars per label — one for income (accent colour) and one for expense (danger colour).
2. THE `IncomeExpenseChart` component SHALL provide a period toggle with four options: Daily, Weekly, Monthly, Yearly, defaulting to Monthly.
3. WHEN a period option is selected, THE `IncomeExpenseChart` component SHALL call `getChartData` with the corresponding `period` value, display a Loading_State placeholder until the new data resolves, and then re-render the chart with the new data.
4. WHILE chart data is loading, THE `IncomeExpenseChart` component SHALL display a Loading_State placeholder.
5. THE `IncomeExpenseChart` component SHALL render a legend identifying the income and expense bars.

### Requirement 5: Category Donut Charts

**User Story:** As an accountant, I want to see donut charts breaking down income and expenses by category, so that I can understand where money is coming from and going to.

#### Acceptance Criteria

1. WHEN the Dashboard renders, THE `CategoryDonutChart` component SHALL display a Recharts `PieChart` with `innerRadius` set to produce a donut shape.
2. THE Dashboard SHALL render two instances of `CategoryDonutChart` — one for `type='income'` and one for `type='expense'` — each fetching data via `getCategoryBreakdown(type)`.
3. WHILE category data is loading, THE `CategoryDonutChart` component SHALL display a Loading_State placeholder.
4. WHEN category data has resolved, THE `CategoryDonutChart` component SHALL render each slice with a distinct colour and display a legend showing category name and percentage.

### Requirement 6: Monthly Cash Flow Line Chart

**User Story:** As an accountant, I want to see a monthly cash flow line chart for the current year, so that I can track income, expense, and profit trends over the year.

#### Acceptance Criteria

1. WHEN the Dashboard renders, THE `CashFlowChart` component SHALL display a Recharts `LineChart` with three lines: income (accent colour), expense (danger colour), and profit (primary colour).
2. THE `CashFlowChart` component SHALL call `getMonthlyCashFlow` with the current calendar year and render the returned 12 data points with month labels on the x-axis.
3. WHILE cash flow data is loading, THE `CashFlowChart` component SHALL display a Loading_State placeholder.
4. THE `CashFlowChart` component SHALL render a legend identifying the three lines.

### Requirement 7: Charts Layout

**User Story:** As an accountant, I want the four charts displayed in a clear grid, so that I can view all financial visualisations without excessive scrolling.

#### Acceptance Criteria

1. WHEN the viewport is at or above the `md` Tailwind breakpoint, THE Dashboard SHALL arrange the four Chart components in a 2×2 grid.
2. WHEN the viewport is below the `md` Tailwind breakpoint, THE Dashboard SHALL stack the four Chart components vertically in a single column.

### Requirement 8: Recent Transactions List

**User Story:** As an accountant, I want to see a list of the most recent transactions on the dashboard, so that I can quickly review recent financial activity.

#### Acceptance Criteria

1. WHEN the Dashboard renders, THE `RecentTransactions` component SHALL call `getRecentTransactions()` and display the 20 most recent transactions.
2. WHILE transaction data is loading, THE `RecentTransactions` component SHALL display a Loading_State placeholder.
3. WHEN transaction data has resolved, THE `RecentTransactions` component SHALL display each record showing: formatted date, `categoryName`, amount formatted as `NPR X,XXX`, and a type badge.
4. WHEN a transaction has `type='income'`, THE `RecentTransactions` component SHALL render the amount in accent green.
5. WHEN a transaction has `type='expense'`, THE `RecentTransactions` component SHALL render the amount in danger red.
6. WHEN a transaction has `type='income'`, THE `RecentTransactions` component SHALL render a badge labelled "Income" in a green style.
7. WHEN a transaction has `type='expense'`, THE `RecentTransactions` component SHALL render a badge labelled "Expense" in a red style.

### Requirement 9: Upcoming Reminders List

**User Story:** As an accountant, I want to see upcoming reminders on the dashboard, so that I can stay on top of pending financial obligations within the next 7 days.

#### Acceptance Criteria

1. WHEN the Dashboard renders, THE `UpcomingReminders` component SHALL call `getUpcomingReminders()` and display only PENDING reminders due within the next 7 days.
2. WHILE reminder data is loading, THE `UpcomingReminders` component SHALL display a Loading_State placeholder.
3. WHEN reminder data has resolved, THE `UpcomingReminders` component SHALL display each reminder showing: a priority indicator dot, the `title`, and the formatted `reminderDate`.
4. WHEN a reminder has `priority='HIGH'`, THE `UpcomingReminders` component SHALL always render the priority dot in danger red.
5. WHEN a reminder has `priority='MEDIUM'`, THE `UpcomingReminders` component SHALL render the priority dot in amber.
6. WHEN a reminder has `priority='LOW'`, THE `UpcomingReminders` component SHALL render the priority dot in gray.
7. WHEN no upcoming reminders exist, THE `UpcomingReminders` component SHALL display a message indicating there are no upcoming reminders.

### Requirement 10: Page Header

**User Story:** As an accountant, I want a clear page header on the dashboard, so that I know which page I am on and the current date.

#### Acceptance Criteria

1. WHEN the Dashboard renders, THE Dashboard SHALL display a heading with the text "Dashboard".
2. WHEN the Dashboard renders, THE Dashboard SHALL display today's date formatted as a human-readable string (e.g., "Monday, 14 July 2025") alongside the heading.

### Requirement 11: Bottom Row Layout

**User Story:** As an accountant, I want the Recent Transactions and Upcoming Reminders sections displayed side by side on wide screens, so that I can see both without scrolling.

#### Acceptance Criteria

1. WHEN the viewport is at or above the `md` Tailwind breakpoint, THE Dashboard SHALL display `RecentTransactions` and `UpcomingReminders` in a 2-column grid.
2. WHEN the viewport is below the `md` Tailwind breakpoint, THE Dashboard SHALL stack `RecentTransactions` above `UpcomingReminders` in a single column.

### Requirement 12: Component Architecture

**User Story:** As a developer, I want each dashboard widget implemented as a focused, self-contained component, so that the codebase is maintainable and each component is independently testable.

#### Acceptance Criteria

1. THE Dashboard SHALL source all displayed data exclusively from Mock_API helper functions and SHALL NOT make any real HTTP requests.
2. WHEN a dashboard widget needs data, THE widget component SHALL manage its own loading state using local `useState` and `useEffect` hooks without relying on Redux.
3. THE `KPICard` component SHALL accept `label`, `amount`, and `variant` props and render accordingly.
4. THE `CategoryDonutChart` component SHALL accept a `type` prop (`'income'|'expense'`) and a `title` prop, and fetch its own data internally.
5. THE Dashboard SHALL install and use `recharts` for all chart components; no other charting library SHALL be introduced.
