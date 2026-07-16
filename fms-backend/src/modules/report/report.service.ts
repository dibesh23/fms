import { prisma } from "../../config/database";

export async function getIncomeReportData(
  from?: string,
  to?: string,
  categoryId?: string,
  paymentMethod?: string,
) {
  const where: any = { deletedAt: null };
  if (from || to) {
    where.transactionDate = {};
    if (from) where.transactionDate.gte = new Date(from);
    if (to) where.transactionDate.lte = new Date(to);
  }
  if (categoryId) where.incomeCategoryId = categoryId;
  if (paymentMethod) where.paymentMethod = paymentMethod;

  return prisma.income.findMany({
    where,
    include: { category: true },
    orderBy: { transactionDate: "desc" },
  });
}

export async function getExpenseReportData(
  from?: string,
  to?: string,
  categoryId?: string,
  paymentMethod?: string,
) {
  const where: any = { deletedAt: null };
  if (from || to) {
    where.expenseDate = {};
    if (from) where.expenseDate.gte = new Date(from);
    if (to) where.expenseDate.lte = new Date(to);
  }
  if (categoryId) where.expenseCategoryId = categoryId;
  if (paymentMethod) where.paymentMethod = paymentMethod;

  return prisma.expense.findMany({
    where,
    include: { category: true },
    orderBy: { expenseDate: "desc" },
  });
}

export async function getProfitLossData(from?: string, to?: string) {
  const incomeWhere: any = { deletedAt: null };
  const expenseWhere: any = { deletedAt: null };
  if (from || to) {
    incomeWhere.transactionDate = {};
    expenseWhere.expenseDate = {};
    if (from) {
      incomeWhere.transactionDate.gte = new Date(from);
      expenseWhere.expenseDate.gte = new Date(from);
    }
    if (to) {
      incomeWhere.transactionDate.lte = new Date(to);
      expenseWhere.expenseDate.lte = new Date(to);
    }
  }

  const incomeAgg = await prisma.income.aggregate({
    where: incomeWhere,
    _sum: { amount: true },
  });
  const expenseAgg = await prisma.expense.aggregate({
    where: expenseWhere,
    _sum: { amount: true },
  });

  const totalIncome = Number(incomeAgg._sum.amount ?? 0);
  const totalExpense = Number(expenseAgg._sum.amount ?? 0);

  return {
    totalIncome,
    totalExpense,
    netProfit: totalIncome - totalExpense,
  };
}

export async function getCategoryIncomeData(from?: string, to?: string) {
  const where: any = { deletedAt: null };
  if (from || to) {
    where.transactionDate = {};
    if (from) where.transactionDate.gte = new Date(from);
    if (to) where.transactionDate.lte = new Date(to);
  }

  const grouped = await prisma.income.groupBy({
    by: ["incomeCategoryId"],
    where,
    _sum: { amount: true },
    _count: { id: true },
  });

  const categories = await prisma.incomeCategory.findMany();
  const catMap = new Map(categories.map((c) => [c.id, c.name]));
  const total = grouped.reduce((s, r) => s + Number(r._sum.amount ?? 0), 0);

  return grouped.map((r) => ({
    category: catMap.get(r.incomeCategoryId) ?? "Unknown",
    transactionCount: r._count.id,
    totalAmount: Number(r._sum.amount ?? 0),
    percentage:
      total > 0
        ? Number(((Number(r._sum.amount ?? 0) / total) * 100).toFixed(2))
        : 0,
  }));
}

export async function getCategoryExpenseData(from?: string, to?: string) {
  const where: any = { deletedAt: null };
  if (from || to) {
    where.expenseDate = {};
    if (from) where.expenseDate.gte = new Date(from);
    if (to) where.expenseDate.lte = new Date(to);
  }

  const grouped = await prisma.expense.groupBy({
    by: ["expenseCategoryId"],
    where,
    _sum: { amount: true },
    _count: { id: true },
  });

  const categories = await prisma.expenseCategory.findMany();
  const catMap = new Map(categories.map((c) => [c.id, c.name]));
  const total = grouped.reduce((s, r) => s + Number(r._sum.amount ?? 0), 0);

  return grouped.map((r) => ({
    category: catMap.get(r.expenseCategoryId) ?? "Unknown",
    transactionCount: r._count.id,
    totalAmount: Number(r._sum.amount ?? 0),
    percentage:
      total > 0
        ? Number(((Number(r._sum.amount ?? 0) / total) * 100).toFixed(2))
        : 0,
  }));
}

export async function getMonthlySummaryData(from?: string, to?: string) {
  const start = from
    ? new Date(from)
    : new Date(new Date().getFullYear(), 0, 1);
  const end = to ? new Date(to) : new Date();

  const result = [];
  const current = new Date(start.getFullYear(), start.getMonth(), 1);

  while (current <= end) {
    const monthStart = new Date(current.getFullYear(), current.getMonth(), 1);
    const monthEnd = new Date(
      current.getFullYear(),
      current.getMonth() + 1,
      0,
      23,
      59,
      59,
      999,
    );

    const incomeAgg = await prisma.income.aggregate({
      where: {
        deletedAt: null,
        transactionDate: { gte: monthStart, lte: monthEnd },
      },
      _sum: { amount: true },
    });
    const expenseAgg = await prisma.expense.aggregate({
      where: {
        deletedAt: null,
        expenseDate: { gte: monthStart, lte: monthEnd },
      },
      _sum: { amount: true },
    });

    const income = Number(incomeAgg._sum.amount ?? 0);
    const expense = Number(expenseAgg._sum.amount ?? 0);

    result.push({
      month: monthStart.toLocaleString("default", {
        month: "long",
        year: "numeric",
      }),
      income,
      expense,
      netProfit: income - expense,
    });

    current.setMonth(current.getMonth() + 1);
  }

  return result;
}

export async function getYearlySummaryData(year: number) {
  const monthly = await getMonthlySummaryData(
    new Date(year, 0, 1).toISOString(),
    new Date(year, 11, 31).toISOString(),
  );

  const totalIncome = monthly.reduce((s, m) => s + m.income, 0);
  const totalExpense = monthly.reduce((s, m) => s + m.expense, 0);

  return {
    year,
    monthlyBreakdown: monthly,
    annualTotals: {
      totalIncome,
      totalExpense,
      netProfit: totalIncome - totalExpense,
    },
  };
}
