import {
  Transaction,
  TransactionType,
  KPIData,
  ChartDataPoint,
  CategoryBreakdownItem,
  MonthlyCashFlowItem,
} from "@/types/transaction";

// Not exported — used internally by mock helpers
const delay = () =>
  new Promise<void>((r) => setTimeout(r, 200 + Math.random() * 200));

export const INCOME_CATEGORIES: readonly string[] = [
  "Fee Collection",
  "Donations",
  "Grants",
  "Miscellaneous Income",
  "Interest Income",
  "Rental Income",
  "Sales Revenue",
  "Service Charges",
  "Consultation Fees",
  "Training Fees",
  "Subscription Revenue",
  "Event Revenue",
  "Sponsorship Income",
  "Refund Received",
  "Other Income",
];

export const EXPENSE_CATEGORIES: readonly string[] = [
  "Salaries",
  "Rent",
  "Utilities",
  "Office Supplies",
  "Travel",
  "Equipment",
  "Software Licenses",
  "Marketing",
  "Insurance",
  "Maintenance",
  "Training",
  "Legal Fees",
  "Accounting Fees",
  "Taxes",
  "Bank Charges",
  "Communication",
  "Fuel",
  "Food & Beverages",
  "Uniforms",
  "Security",
  "Printing",
  "Internet",
  "Subscriptions",
  "Events",
  "Donations Given",
  "Research",
  "Depreciation",
  "Repairs",
  "Consulting",
  "Other Expenses",
];

// Helper: build a Date offset by N months from today
function monthsAgo(n: number, dayOfMonth = 15): Date {
  const d = new Date();
  d.setDate(dayOfMonth);
  d.setMonth(d.getMonth() - n);
  d.setHours(10, 0, 0, 0);
  return d;
}

export const SEEDED_TRANSACTIONS: Transaction[] = [
  // ── Month 0 (current month) ────────────────────────────────────────────────
  {
    id: "tx-001",
    type: "income",
    date: monthsAgo(0, 5).toISOString(),
    amount: 45000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — current month",
  },
  {
    id: "tx-002",
    type: "expense",
    date: monthsAgo(0, 8).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — current month",
  },
  {
    id: "tx-003",
    type: "income",
    date: monthsAgo(0, 10).toISOString(),
    amount: 12000,
    categoryName: "Donations",
    description: "Corporate donation received",
  },
  {
    id: "tx-004",
    type: "expense",
    date: monthsAgo(0, 12).toISOString(),
    amount: 18000,
    categoryName: "Rent",
    description: "Office rent — current month",
  },
  {
    id: "tx-005",
    type: "income",
    date: monthsAgo(0, 14).toISOString(),
    amount: 30000,
    categoryName: "Grants",
    description: "Government grant disbursement",
  },
  {
    id: "tx-006",
    type: "expense",
    date: monthsAgo(0, 16).toISOString(),
    amount: 5500,
    categoryName: "Utilities",
    description: "Electricity and water bills",
  },
  {
    id: "tx-007",
    type: "income",
    date: monthsAgo(0, 18).toISOString(),
    amount: 8000,
    categoryName: "Service Charges",
    description: "Service charge from clients",
  },
  {
    id: "tx-008",
    type: "expense",
    date: monthsAgo(0, 20).toISOString(),
    amount: 3200,
    categoryName: "Office Supplies",
    description: "Stationery and office supplies",
  },

  // ── Month 1 ────────────────────────────────────────────────────────────────
  {
    id: "tx-009",
    type: "income",
    date: monthsAgo(1, 3).toISOString(),
    amount: 47500,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — last month",
  },
  {
    id: "tx-010",
    type: "expense",
    date: monthsAgo(1, 6).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — last month",
  },
  {
    id: "tx-011",
    type: "income",
    date: monthsAgo(1, 9).toISOString(),
    amount: 15000,
    categoryName: "Interest Income",
    description: "Bank interest income",
  },
  {
    id: "tx-012",
    type: "expense",
    date: monthsAgo(1, 12).toISOString(),
    amount: 18000,
    categoryName: "Rent",
    description: "Office rent — last month",
  },
  {
    id: "tx-013",
    type: "income",
    date: monthsAgo(1, 15).toISOString(),
    amount: 22000,
    categoryName: "Consultation Fees",
    description: "Consulting services provided",
  },
  {
    id: "tx-014",
    type: "expense",
    date: monthsAgo(1, 18).toISOString(),
    amount: 9500,
    categoryName: "Travel",
    description: "Staff travel reimbursements",
  },
  {
    id: "tx-015",
    type: "expense",
    date: monthsAgo(1, 22).toISOString(),
    amount: 6200,
    categoryName: "Marketing",
    description: "Digital marketing campaign",
  },
  {
    id: "tx-016",
    type: "income",
    date: monthsAgo(1, 25).toISOString(),
    amount: 11000,
    categoryName: "Rental Income",
    description: "Rental income from premises",
  },
  // ── Month 2 ────────────────────────────────────────────────────────────────
  {
    id: "tx-017",
    type: "income",
    date: monthsAgo(2, 4).toISOString(),
    amount: 44000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 2 months ago",
  },
  {
    id: "tx-018",
    type: "expense",
    date: monthsAgo(2, 7).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 2 months ago",
  },
  {
    id: "tx-019",
    type: "income",
    date: monthsAgo(2, 11).toISOString(),
    amount: 35000,
    categoryName: "Grants",
    description: "NGO grant for projects",
  },
  {
    id: "tx-020",
    type: "expense",
    date: monthsAgo(2, 14).toISOString(),
    amount: 42000,
    categoryName: "Equipment",
    description: "Office equipment purchase",
  },

  {
    id: "tx-021",
    type: "income",
    date: monthsAgo(2, 17).toISOString(),
    amount: 18500,
    categoryName: "Training Fees",
    description: "Training programme fees collected",
  },
  {
    id: "tx-022",
    type: "expense",
    date: monthsAgo(2, 20).toISOString(),
    amount: 7800,
    categoryName: "Insurance",
    description: "Annual insurance premium instalment",
  },
  {
    id: "tx-023",
    type: "expense",
    date: monthsAgo(2, 24).toISOString(),
    amount: 4500,
    categoryName: "Communication",
    description: "Phone and internet bills",
  },
  {
    id: "tx-024",
    type: "income",
    date: monthsAgo(2, 28).toISOString(),
    amount: 9000,
    categoryName: "Subscription Revenue",
    description: "Annual subscription renewals",
  },
  // ── Month 3 ────────────────────────────────────────────────────────────────
  {
    id: "tx-025",
    type: "income",
    date: monthsAgo(3, 2).toISOString(),
    amount: 50000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 3 months ago",
  },
  {
    id: "tx-026",
    type: "expense",
    date: monthsAgo(3, 5).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 3 months ago",
  },
  {
    id: "tx-027",
    type: "income",
    date: monthsAgo(3, 9).toISOString(),
    amount: 28000,
    categoryName: "Event Revenue",
    description: "Annual fundraising event revenue",
  },
  {
    id: "tx-028",
    type: "expense",
    date: monthsAgo(3, 13).toISOString(),
    amount: 25000,
    categoryName: "Events",
    description: "Annual event organisation costs",
  },
  {
    id: "tx-029",
    type: "expense",
    date: monthsAgo(3, 17).toISOString(),
    amount: 12000,
    categoryName: "Software Licenses",
    description: "Annual software licence renewals",
  },
  {
    id: "tx-030",
    type: "income",
    date: monthsAgo(3, 21).toISOString(),
    amount: 14000,
    categoryName: "Sales Revenue",
    description: "Product sales revenue",
  },
  {
    id: "tx-031",
    type: "expense",
    date: monthsAgo(3, 25).toISOString(),
    amount: 8500,
    categoryName: "Maintenance",
    description: "Building maintenance work",
  },
  {
    id: "tx-032",
    type: "income",
    date: monthsAgo(3, 28).toISOString(),
    amount: 6500,
    categoryName: "Miscellaneous Income",
    description: "Miscellaneous income received",
  },

  // ── Month 4 ────────────────────────────────────────────────────────────────
  {
    id: "tx-033",
    type: "income",
    date: monthsAgo(4, 4).toISOString(),
    amount: 43000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 4 months ago",
  },
  {
    id: "tx-034",
    type: "expense",
    date: monthsAgo(4, 8).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 4 months ago",
  },
  {
    id: "tx-035",
    type: "income",
    date: monthsAgo(4, 12).toISOString(),
    amount: 20000,
    categoryName: "Sponsorship Income",
    description: "Corporate sponsorship received",
  },
  {
    id: "tx-036",
    type: "expense",
    date: monthsAgo(4, 16).toISOString(),
    amount: 15000,
    categoryName: "Legal Fees",
    description: "Legal consultation charges",
  },
  {
    id: "tx-037",
    type: "expense",
    date: monthsAgo(4, 19).toISOString(),
    amount: 11000,
    categoryName: "Accounting Fees",
    description: "External accounting services",
  },
  {
    id: "tx-038",
    type: "income",
    date: monthsAgo(4, 23).toISOString(),
    amount: 7500,
    categoryName: "Refund Received",
    description: "Vendor refund received",
  },
  {
    id: "tx-039",
    type: "expense",
    date: monthsAgo(4, 26).toISOString(),
    amount: 19000,
    categoryName: "Taxes",
    description: "Quarterly tax payment",
  },
  {
    id: "tx-040",
    type: "income",
    date: monthsAgo(4, 28).toISOString(),
    amount: 16000,
    categoryName: "Service Charges",
    description: "Service charges collected",
  },
  // ── Month 5 ────────────────────────────────────────────────────────────────
  {
    id: "tx-041",
    type: "income",
    date: monthsAgo(5, 3).toISOString(),
    amount: 48000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 5 months ago",
  },
  {
    id: "tx-042",
    type: "expense",
    date: monthsAgo(5, 6).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 5 months ago",
  },
  {
    id: "tx-043",
    type: "income",
    date: monthsAgo(5, 10).toISOString(),
    amount: 25000,
    categoryName: "Grants",
    description: "International NGO grant",
  },
  {
    id: "tx-044",
    type: "expense",
    date: monthsAgo(5, 14).toISOString(),
    amount: 3800,
    categoryName: "Fuel",
    description: "Vehicle fuel expenses",
  },

  {
    id: "tx-045",
    type: "income",
    date: monthsAgo(5, 18).toISOString(),
    amount: 13000,
    categoryName: "Consultation Fees",
    description: "Consulting fees from external partners",
  },
  {
    id: "tx-046",
    type: "expense",
    date: monthsAgo(5, 22).toISOString(),
    amount: 5000,
    categoryName: "Food & Beverages",
    description: "Staff meeting refreshments",
  },
  {
    id: "tx-047",
    type: "expense",
    date: monthsAgo(5, 26).toISOString(),
    amount: 2800,
    categoryName: "Printing",
    description: "Brochure and report printing",
  },
  {
    id: "tx-048",
    type: "income",
    date: monthsAgo(5, 28).toISOString(),
    amount: 9500,
    categoryName: "Other Income",
    description: "Miscellaneous other income",
  },
  // ── Month 6 ────────────────────────────────────────────────────────────────
  {
    id: "tx-049",
    type: "income",
    date: monthsAgo(6, 4).toISOString(),
    amount: 46000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 6 months ago",
  },
  {
    id: "tx-050",
    type: "expense",
    date: monthsAgo(6, 7).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 6 months ago",
  },
  {
    id: "tx-051",
    type: "income",
    date: monthsAgo(6, 11).toISOString(),
    amount: 32000,
    categoryName: "Sales Revenue",
    description: "Product and service sales",
  },
  {
    id: "tx-052",
    type: "expense",
    date: monthsAgo(6, 15).toISOString(),
    amount: 6700,
    categoryName: "Security",
    description: "Security services for premises",
  },
  {
    id: "tx-053",
    type: "expense",
    date: monthsAgo(6, 19).toISOString(),
    amount: 4200,
    categoryName: "Internet",
    description: "Office internet subscription",
  },
  {
    id: "tx-054",
    type: "income",
    date: monthsAgo(6, 23).toISOString(),
    amount: 17000,
    categoryName: "Training Fees",
    description: "Training programme fees",
  },
  {
    id: "tx-055",
    type: "expense",
    date: monthsAgo(6, 27).toISOString(),
    amount: 9200,
    categoryName: "Repairs",
    description: "Office repairs and maintenance",
  },
  {
    id: "tx-056",
    type: "income",
    date: monthsAgo(6, 28).toISOString(),
    amount: 5500,
    categoryName: "Interest Income",
    description: "Fixed deposit interest income",
  },

  // ── Month 7 ────────────────────────────────────────────────────────────────
  {
    id: "tx-057",
    type: "income",
    date: monthsAgo(7, 3).toISOString(),
    amount: 51000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 7 months ago",
  },
  {
    id: "tx-058",
    type: "expense",
    date: monthsAgo(7, 6).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 7 months ago",
  },
  {
    id: "tx-059",
    type: "income",
    date: monthsAgo(7, 10).toISOString(),
    amount: 40000,
    categoryName: "Grants",
    description: "Project grant funds received",
  },
  {
    id: "tx-060",
    type: "expense",
    date: monthsAgo(7, 14).toISOString(),
    amount: 22000,
    categoryName: "Training",
    description: "Staff training programme",
  },
  {
    id: "tx-061",
    type: "expense",
    date: monthsAgo(7, 18).toISOString(),
    amount: 3500,
    categoryName: "Bank Charges",
    description: "Bank service fees",
  },
  {
    id: "tx-062",
    type: "income",
    date: monthsAgo(7, 22).toISOString(),
    amount: 12500,
    categoryName: "Rental Income",
    description: "Monthly rental income",
  },
  {
    id: "tx-063",
    type: "expense",
    date: monthsAgo(7, 25).toISOString(),
    amount: 7000,
    categoryName: "Uniforms",
    description: "Staff uniform purchase",
  },
  {
    id: "tx-064",
    type: "income",
    date: monthsAgo(7, 27).toISOString(),
    amount: 8000,
    categoryName: "Subscription Revenue",
    description: "Subscription fees collected",
  },
  // ── Month 8 ────────────────────────────────────────────────────────────────
  {
    id: "tx-065",
    type: "income",
    date: monthsAgo(8, 4).toISOString(),
    amount: 42000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 8 months ago",
  },
  {
    id: "tx-066",
    type: "expense",
    date: monthsAgo(8, 7).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 8 months ago",
  },
  {
    id: "tx-067",
    type: "income",
    date: monthsAgo(8, 11).toISOString(),
    amount: 18000,
    categoryName: "Sponsorship Income",
    description: "Event sponsorship received",
  },
  {
    id: "tx-068",
    type: "expense",
    date: monthsAgo(8, 15).toISOString(),
    amount: 30000,
    categoryName: "Consulting",
    description: "External consulting services",
  },

  {
    id: "tx-069",
    type: "expense",
    date: monthsAgo(8, 19).toISOString(),
    amount: 14000,
    categoryName: "Subscriptions",
    description: "Software and service subscriptions",
  },
  {
    id: "tx-070",
    type: "income",
    date: monthsAgo(8, 23).toISOString(),
    amount: 21000,
    categoryName: "Event Revenue",
    description: "Workshop event proceeds",
  },
  {
    id: "tx-071",
    type: "expense",
    date: monthsAgo(8, 27).toISOString(),
    amount: 5800,
    categoryName: "Depreciation",
    description: "Asset depreciation charge",
  },
  {
    id: "tx-072",
    type: "income",
    date: monthsAgo(8, 28).toISOString(),
    amount: 6000,
    categoryName: "Miscellaneous Income",
    description: "Other miscellaneous income",
  },
  // ── Month 9 ────────────────────────────────────────────────────────────────
  {
    id: "tx-073",
    type: "income",
    date: monthsAgo(9, 3).toISOString(),
    amount: 49000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 9 months ago",
  },
  {
    id: "tx-074",
    type: "expense",
    date: monthsAgo(9, 6).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 9 months ago",
  },
  {
    id: "tx-075",
    type: "income",
    date: monthsAgo(9, 10).toISOString(),
    amount: 27000,
    categoryName: "Donations",
    description: "Donor contributions received",
  },
  {
    id: "tx-076",
    type: "expense",
    date: monthsAgo(9, 14).toISOString(),
    amount: 16000,
    categoryName: "Donations Given",
    description: "Charitable donations made",
  },
  {
    id: "tx-077",
    type: "income",
    date: monthsAgo(9, 18).toISOString(),
    amount: 10000,
    categoryName: "Service Charges",
    description: "Processing service charges",
  },
  {
    id: "tx-078",
    type: "expense",
    date: monthsAgo(9, 22).toISOString(),
    amount: 8800,
    categoryName: "Research",
    description: "Research and development expenses",
  },
  {
    id: "tx-079",
    type: "expense",
    date: monthsAgo(9, 26).toISOString(),
    amount: 4100,
    categoryName: "Utilities",
    description: "Water, electricity, gas bills",
  },
  {
    id: "tx-080",
    type: "income",
    date: monthsAgo(9, 28).toISOString(),
    amount: 11500,
    categoryName: "Consultation Fees",
    description: "Advisory consultation income",
  },

  // ── Month 10 ───────────────────────────────────────────────────────────────
  {
    id: "tx-081",
    type: "income",
    date: monthsAgo(10, 4).toISOString(),
    amount: 44500,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 10 months ago",
  },
  {
    id: "tx-082",
    type: "expense",
    date: monthsAgo(10, 7).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 10 months ago",
  },
  {
    id: "tx-083",
    type: "income",
    date: monthsAgo(10, 11).toISOString(),
    amount: 38000,
    categoryName: "Grants",
    description: "Educational grant disbursement",
  },
  {
    id: "tx-084",
    type: "expense",
    date: monthsAgo(10, 15).toISOString(),
    amount: 17500,
    categoryName: "Equipment",
    description: "Computer and IT equipment",
  },
  {
    id: "tx-085",
    type: "income",
    date: monthsAgo(10, 19).toISOString(),
    amount: 7000,
    categoryName: "Refund Received",
    description: "Tax refund received",
  },
  {
    id: "tx-086",
    type: "expense",
    date: monthsAgo(10, 23).toISOString(),
    amount: 13000,
    categoryName: "Marketing",
    description: "Annual marketing spend",
  },
  // ── Month 11 ───────────────────────────────────────────────────────────────
  {
    id: "tx-087",
    type: "income",
    date: monthsAgo(11, 3).toISOString(),
    amount: 52000,
    categoryName: "Fee Collection",
    description: "Monthly fee collection — 11 months ago",
  },
  {
    id: "tx-088",
    type: "expense",
    date: monthsAgo(11, 6).toISOString(),
    amount: 85000,
    categoryName: "Salaries",
    description: "Staff salaries — 11 months ago",
  },
  {
    id: "tx-089",
    type: "income",
    date: monthsAgo(11, 10).toISOString(),
    amount: 23000,
    categoryName: "Sales Revenue",
    description: "Year-end product sales",
  },
  {
    id: "tx-090",
    type: "expense",
    date: monthsAgo(11, 14).toISOString(),
    amount: 9500,
    categoryName: "Taxes",
    description: "Year-end tax obligations",
  },
];

// ── Helper: get ISO week number (Monday-based) ─────────────────────────────
function getISOWeek(d: Date): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  // Set to nearest Thursday: current date + 4 - current day number (Mon=1..Sun=7)
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

// ── Helper: get Monday of the ISO week containing d ────────────────────────
function getWeekMonday(d: Date): Date {
  const day = d.getDay() || 7; // 1=Mon … 7=Sun
  const monday = new Date(d);
  monday.setDate(d.getDate() - (day - 1));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

// ── getKPIs ────────────────────────────────────────────────────────────────
export async function getKPIs(): Promise<KPIData> {
  await delay();

  const now = new Date();
  const todayY = now.getFullYear();
  const todayM = now.getMonth();
  const todayD = now.getDate();

  const weekMonday = getWeekMonday(now);
  const weekSunday = new Date(weekMonday);
  weekSunday.setDate(weekMonday.getDate() + 6);
  weekSunday.setHours(23, 59, 59, 999);

  function zeroPeriod() {
    return { income: 0, expense: 0, profit: 0 };
  }

  const result: KPIData = {
    today: zeroPeriod(),
    week: zeroPeriod(),
    month: zeroPeriod(),
    year: zeroPeriod(),
  };

  for (const tx of SEEDED_TRANSACTIONS) {
    const d = new Date(tx.date);
    const y = d.getFullYear();
    const m = d.getMonth();
    const day = d.getDate();

    // year
    if (y === todayY) {
      if (tx.type === "income") result.year.income += tx.amount;
      else result.year.expense += tx.amount;
    }

    // month
    if (y === todayY && m === todayM) {
      if (tx.type === "income") result.month.income += tx.amount;
      else result.month.expense += tx.amount;
    }

    // week (ISO week: Monday–Sunday)
    if (d >= weekMonday && d <= weekSunday) {
      if (tx.type === "income") result.week.income += tx.amount;
      else result.week.expense += tx.amount;
    }

    // today
    if (y === todayY && m === todayM && day === todayD) {
      if (tx.type === "income") result.today.income += tx.amount;
      else result.today.expense += tx.amount;
    }
  }

  // compute profit for each period
  result.today.profit = result.today.income - result.today.expense;
  result.week.profit = result.week.income - result.week.expense;
  result.month.profit = result.month.income - result.month.expense;
  result.year.profit = result.year.income - result.year.expense;

  return result;
}

// ── getChartData ───────────────────────────────────────────────────────────
export async function getChartData(period: string): Promise<ChartDataPoint[]> {
  await delay();

  if (!["daily", "weekly", "monthly", "yearly"].includes(period)) {
    return [];
  }

  const MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Accumulate into a Map<key, {income, expense}>
  const map = new Map<string, { income: number; expense: number }>();

  for (const tx of SEEDED_TRANSACTIONS) {
    const d = new Date(tx.date);
    let key: string;

    if (period === "monthly") {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      key = `${y}-${m}`;
    } else if (period === "yearly") {
      key = String(d.getFullYear());
    } else if (period === "weekly") {
      const week = getISOWeek(d);
      const y = d.getFullYear();
      key = `${y}-W${String(week).padStart(2, "0")}`;
    } else {
      // daily
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      key = `${y}-${m}-${day}`;
    }

    if (!map.has(key)) {
      map.set(key, { income: 0, expense: 0 });
    }
    const entry = map.get(key)!;
    if (tx.type === "income") entry.income += tx.amount;
    else entry.expense += tx.amount;
  }

  // Sort keys and build result
  const sortedKeys = Array.from(map.keys()).sort();

  return sortedKeys.map((key) => {
    const { income, expense } = map.get(key)!;

    let label: string;
    if (period === "monthly") {
      // key = "YYYY-MM"
      const [y, m] = key.split("-");
      label = `${MONTH_NAMES[parseInt(m, 10) - 1]} ${y}`;
    } else if (period === "yearly") {
      label = key;
    } else if (period === "weekly") {
      // key = "YYYY-Www"
      const [y, w] = key.split("-W");
      label = `Week ${parseInt(w, 10)} ${y}`;
    } else {
      // daily — key = "YYYY-MM-DD"
      const [, m, day] = key.split("-");
      label = `${parseInt(day, 10)} ${MONTH_NAMES[parseInt(m, 10) - 1]}`;
    }

    return { label, income, expense, profit: income - expense };
  });
}

// ── getCategoryBreakdown ───────────────────────────────────────────────────
export async function getCategoryBreakdown(
  type: TransactionType,
): Promise<CategoryBreakdownItem[]> {
  await delay();

  const categoryMap = new Map<string, number>();

  for (const tx of SEEDED_TRANSACTIONS) {
    if (tx.type !== type) continue;
    categoryMap.set(
      tx.categoryName,
      (categoryMap.get(tx.categoryName) ?? 0) + tx.amount,
    );
  }

  const totalAmount = Array.from(categoryMap.values()).reduce(
    (sum, v) => sum + v,
    0,
  );

  if (totalAmount === 0) return [];

  const items: CategoryBreakdownItem[] = Array.from(categoryMap.entries()).map(
    ([category, amount]) => ({
      category,
      amount,
      percent: Math.round((amount / totalAmount) * 10000) / 100, // 2 dp
    }),
  );

  // Adjust the largest item so all percents sum exactly to 100
  const sumPercents = items.reduce((s, i) => s + i.percent, 0);
  const diff = Math.round((100 - sumPercents) * 100) / 100;
  if (diff !== 0) {
    const largestIdx = items.reduce(
      (maxIdx, item, idx, arr) =>
        item.amount > arr[maxIdx].amount ? idx : maxIdx,
      0,
    );
    items[largestIdx].percent =
      Math.round((items[largestIdx].percent + diff) * 100) / 100;
  }

  return items;
}

// ── getMonthlyCashFlow ─────────────────────────────────────────────────────
export async function getMonthlyCashFlow(
  year: number,
): Promise<MonthlyCashFlowItem[]> {
  await delay();

  const MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const months: MonthlyCashFlowItem[] = MONTH_NAMES.map((month) => ({
    month,
    income: 0,
    expense: 0,
    profit: 0,
  }));

  for (const tx of SEEDED_TRANSACTIONS) {
    const d = new Date(tx.date);
    if (d.getFullYear() !== year) continue;
    const m = d.getMonth(); // 0-based
    if (tx.type === "income") months[m].income += tx.amount;
    else months[m].expense += tx.amount;
  }

  for (const item of months) {
    item.profit = item.income - item.expense;
  }

  return months;
}

// ── getRecentTransactions ──────────────────────────────────────────────────
export async function getRecentTransactions(): Promise<Transaction[]> {
  await delay();

  return [...SEEDED_TRANSACTIONS]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 20);
}
