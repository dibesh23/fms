import { Prisma } from "@prisma/client";
import { prisma } from "../../config/database";
import { getPagination, buildMeta } from "../../utils/pagination";
import { writeAuditLog } from "../../services/audit.service";

interface ListExpenseParams {
  page?: string;
  limit?: string;
  from?: string;
  to?: string;
  category_id?: string;
  payment_method?: string;
  amount_min?: string;
  amount_max?: string;
  vendor_name?: string;
  search?: string;
}

export async function listExpense(params: ListExpenseParams) {
  const { page, limit, skip } = getPagination(params);

  const where: Prisma.ExpenseWhereInput = { deletedAt: null };

  if (params.from || params.to) {
    where.expenseDate = {};
    if (params.from) where.expenseDate.gte = new Date(params.from);
    if (params.to) where.expenseDate.lte = new Date(params.to);
  }
  if (params.category_id) where.expenseCategoryId = params.category_id;
  if (params.payment_method) where.paymentMethod = params.payment_method;
  if (params.vendor_name)
    where.vendorName = { contains: params.vendor_name, mode: "insensitive" };
  if (params.amount_min || params.amount_max) {
    where.amount = {};
    if (params.amount_min) where.amount.gte = params.amount_min;
    if (params.amount_max) where.amount.lte = params.amount_max;
  }
  if (params.search) {
    where.OR = [
      { description: { contains: params.search, mode: "insensitive" } },
      { vendorName: { contains: params.search, mode: "insensitive" } },
      { billNumber: { contains: params.search, mode: "insensitive" } },
    ];
  }

  const [records, total] = await Promise.all([
    prisma.expense.findMany({
      where,
      skip,
      take: limit,
      orderBy: { expenseDate: "desc" },
      include: { category: true },
    }),
    prisma.expense.count({ where }),
  ]);

  return { records, meta: buildMeta(total, page, limit) };
}

export async function getExpenseById(id: string) {
  const record = await prisma.expense.findFirst({
    where: { id, deletedAt: null },
    include: { category: true },
  });
  if (!record)
    throw {
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Expense record not found",
    };

  const attachments = await prisma.attachment.findMany({
    where: { entityType: "expense", entityId: id, deletedAt: null },
  });

  return {
    ...record,
    attachments: attachments.map((a) => ({
      ...a,
      fileSize: a.fileSize.toString(),
    })),
  };
}

export async function createExpense(data: any, userId: string) {
  const expDate = new Date(data.expenseDate);
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 1);
  if (expDate > maxDate) {
    throw {
      statusCode: 422,
      code: "INVALID_DATE",
      message: "Expense date cannot be in the future",
    };
  }

  const record = await prisma.expense.create({
    data: {
      expenseDate: expDate,
      amount: data.amount,
      expenseCategoryId: data.expenseCategoryId,
      vendorName: data.vendorName,
      paymentMethod: data.paymentMethod,
      billNumber: data.billNumber,
      description: data.description,
      createdBy: userId,
    },
  });

  await writeAuditLog({
    userId,
    action: "EXPENSE_CREATED",
    entityType: "expense",
    entityId: record.id,
    newValues: record,
  });

  return record;
}

export async function updateExpense(id: string, data: any, userId: string) {
  const existing = await prisma.expense.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw {
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Expense record not found",
    };

  const updateData: any = { ...data, updatedBy: userId };
  if (data.expenseDate) updateData.expenseDate = new Date(data.expenseDate);

  const record = await prisma.expense.update({
    where: { id },
    data: updateData,
  });

  await writeAuditLog({
    userId,
    action: "EXPENSE_UPDATED",
    entityType: "expense",
    entityId: id,
    oldValues: existing,
    newValues: record,
  });

  return record;
}

export async function deleteExpense(id: string, userId: string) {
  const existing = await prisma.expense.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw {
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Expense record not found",
    };

  await prisma.expense.update({
    where: { id },
    data: { deletedAt: new Date(), updatedBy: userId },
  });

  await writeAuditLog({
    userId,
    action: "EXPENSE_DELETED",
    entityType: "expense",
    entityId: id,
    oldValues: existing,
  });
}
