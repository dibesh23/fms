import { prisma } from "../../config/database";
import { getDateRange } from "../../utils/dataHelpers";

async function sumIncome(start: Date, end: Date) {
  const result = await prisma.income.aggregate({
    where: { deletedAt: null, transactionDate: { gte: start, lte: end } },
    _sum: { amount: true },
  });
  return Number(result._sum.amount ?? 0);
}

async function sumExpense(start: Date, end: Date) {
  const result = await prisma.expense.aggregate({
    where: { deletedAt: null, expenseDate: { gte: start, lte: end } },
    _sum: { amount: true },
  });
  return Number(result._sum.amount ?? 0);
}

export async function getKpis() {
  const periods: Array<"today" | "week" | "month" | "year"> = [
    "today",
    "week",
    "month",
    "year",
  ];
  const result: any = {};

  for (const period of periods) {
    const { start, end } = getDateRange(period);
    const income = await sumIncome(start, end);
    const expense = await sumExpense(start, end);
    result[period] = {
      income,
      expense,
      profit: income - expense,
    };
  }

  return result;
}

export async function getIncomeExpenseChart(
  period: "daily" | "weekly" | "monthly" | "yearly",
) {
  // Last N buckets depending on period
  const buckets: { label: string; income: number; expense: number }[] = [];
  const now = new Date();

  if (period === "daily") {
    for (let i = 6; i >= 0; i--) {
      const day = new Date(now);
      day.setDate(day.getDate() - i);
      const start = new Date(day.setHours(0, 0, 0, 0));
      const end = new Date(day.setHours(23, 59, 59, 999));
      const income = await sumIncome(start, end);
      const expense = await sumExpense(start, end);
      buckets.push({
        label: start.toISOString().slice(0, 10),
        income,
        expense,
      });
    }
  } else if (period === "monthly") {
    for (let i = 11; i >= 0; i--) {
      const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const start = new Date(month.getFullYear(), month.getMonth(), 1);
      const end = new Date(
        month.getFullYear(),
        month.getMonth() + 1,
        0,
        23,
        59,
        59,
        999,
      );
      const income = await sumIncome(start, end);
      const expense = await sumExpense(start, end);
      buckets.push({
        label: `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}`,
        income,
        expense,
      });
    }
  } else if (period === "yearly") {
    for (let i = 4; i >= 0; i--) {
      const year = now.getFullYear() - i;
      const start = new Date(year, 0, 1);
      const end = new Date(year, 11, 31, 23, 59, 59, 999);
      const income = await sumIncome(start, end);
      const expense = await sumExpense(start, end);
      buckets.push({ label: String(year), income, expense });
    }
  } else {
    // weekly - last 8 weeks
    for (let i = 7; i >= 0; i--) {
      const day = new Date(now);
      day.setDate(day.getDate() - i * 7);
      const dow = day.getDay();
      const diff = day.getDate() - dow + (dow === 0 ? -6 : 1);
      const start = new Date(day.setDate(diff));
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      const income = await sumIncome(start, end);
      const expense = await sumExpense(start, end);
      buckets.push({
        label: start.toISOString().slice(0, 10),
        income,
        expense,
      });
    }
  }

  return buckets.map((b) => ({ ...b, profit: b.income - b.expense }));
}

export async function getIncomeByCategory(from?: string, to?: string) {
  const where: any = { deletedAt: null };
  if (from || to) {
    where.transactionDate = {};
    if (from) where.transactionDate.gte = new Date(from);
    if (to) where.transactionDate.lte = new Date(to);
  }

  const records = await prisma.income.groupBy({
    by: ["incomeCategoryId"],
    where,
    _sum: { amount: true },
  });

  const categories = await prisma.incomeCategory.findMany();
  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  const total = records.reduce((sum, r) => sum + Number(r._sum.amount ?? 0), 0);

  return records.map((r) => {
    const amount = Number(r._sum.amount ?? 0);
    return {
      categoryId: r.incomeCategoryId,
      categoryName: catMap.get(r.incomeCategoryId) ?? "Unknown",
      amount,
      percentage: total > 0 ? Number(((amount / total) * 100).toFixed(2)) : 0,
    };
  });
}

export async function getExpenseByCategory(from?: string, to?: string) {
  const where: any = { deletedAt: null };
  if (from || to) {
    where.expenseDate = {};
    if (from) where.expenseDate.gte = new Date(from);
    if (to) where.expenseDate.lte = new Date(to);
  }

  const records = await prisma.expense.groupBy({
    by: ["expenseCategoryId"],
    where,
    _sum: { amount: true },
  });

  const categories = await prisma.expenseCategory.findMany();
  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  const total = records.reduce((sum, r) => sum + Number(r._sum.amount ?? 0), 0);

  return records.map((r) => {
    const amount = Number(r._sum.amount ?? 0);
    return {
      categoryId: r.expenseCategoryId,
      categoryName: catMap.get(r.expenseCategoryId) ?? "Unknown",
      amount,
      percentage: total > 0 ? Number(((amount / total) * 100).toFixed(2)) : 0,
    };
  });
}

export async function getMonthlyCashFlow(year: number) {
  const result = [];
  for (let month = 0; month < 12; month++) {
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0, 23, 59, 59, 999);
    const income = await sumIncome(start, end);
    const expense = await sumExpense(start, end);
    result.push({
      month: start.toLocaleString("default", { month: "short" }),
      income,
      expense,
      netProfit: income - expense,
    });
  }
  return result;
}

export async function getRecentTransactions() {
  const [incomes, expenses] = await Promise.all([
    prisma.income.findMany({
      where: { deletedAt: null },
      take: 20,
      orderBy: { transactionDate: "desc" },
      include: { category: true },
    }),
    prisma.expense.findMany({
      where: { deletedAt: null },
      take: 20,
      orderBy: { expenseDate: "desc" },
      include: { category: true },
    }),
  ]);

  const combined = [
    ...incomes.map((i) => ({
      id: i.id,
      type: "income" as const,
      date: i.transactionDate,
      amount: Number(i.amount),
      category: i.category.name,
      description: i.description ?? i.clientName ?? "",
    })),
    ...expenses.map((e) => ({
      id: e.id,
      type: "expense" as const,
      date: e.expenseDate,
      amount: Number(e.amount),
      category: e.category.name,
      description: e.description ?? e.vendorName ?? "",
    })),
  ];

  combined.sort((a, b) => b.date.getTime() - a.date.getTime());
  return combined.slice(0, 20);
}

export async function getUpcomingReminders() {
  const now = new Date();
  const sevenDaysOut = new Date(now);
  sevenDaysOut.setDate(sevenDaysOut.getDate() + 7);

  return prisma.reminder.findMany({
    where: {
      deletedAt: null,
      status: "PENDING",
      reminderDate: { gte: now, lte: sevenDaysOut },
    },
    orderBy: [{ reminderDate: "asc" }, { priority: "desc" }],
  });
}
