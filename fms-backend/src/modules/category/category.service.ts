import { prisma } from "../../config/database";

export async function listIncomeCategories() {
  return prisma.incomeCategory.findMany({
    where: { deletedAt: null },
    orderBy: { name: "asc" },
  });
}

export async function listExpenseCategories() {
  return prisma.expenseCategory.findMany({
    where: { deletedAt: null },
    orderBy: [{ groupName: "asc" }, { name: "asc" }],
  });
}
