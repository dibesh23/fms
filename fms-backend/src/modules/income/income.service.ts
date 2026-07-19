import { Prisma } from "@prisma/client";
import { prisma } from "../../config/database";
import { getPagination, buildMeta } from "../../utils/pagination";
import { writeAuditLog } from "../../services/audit.service";

interface ListIncomeParams {
  page?: string;
  limit?: string;
  from?: string;
  to?: string;
  category_id?: string;
  payment_method?: string;
  amount_min?: string;
  amount_max?: string;
  client_name?: string;
  search?: string;
}

export async function listIncome(params: ListIncomeParams) {
  const { page, limit, skip } = getPagination(params);

  const where: Prisma.IncomeWhereInput = { deletedAt: null };

  if (params.from || params.to) {
    where.transactionDate = {};
    if (params.from) where.transactionDate.gte = new Date(params.from);
    if (params.to) where.transactionDate.lte = new Date(params.to);
  }
  if (params.category_id) where.incomeCategoryId = params.category_id;
  if (params.payment_method) where.paymentMethod = params.payment_method;
  if (params.client_name)
    where.clientName = { contains: params.client_name, mode: "insensitive" };
  if (params.amount_min || params.amount_max) {
    where.amount = {};
    if (params.amount_min) where.amount.gte = params.amount_min;
    if (params.amount_max) where.amount.lte = params.amount_max;
  }
  if (params.search) {
    where.OR = [
      { description: { contains: params.search, mode: "insensitive" } },
      { clientName: { contains: params.search, mode: "insensitive" } },
      { referenceNumber: { contains: params.search, mode: "insensitive" } },
      { invoiceNumber: { contains: params.search, mode: "insensitive" } },
    ];
  }

  const [records, total] = await Promise.all([
    prisma.income.findMany({
      where,
      skip,
      take: limit,
      orderBy: { transactionDate: "desc" },
      include: { category: true },
    }),
    prisma.income.count({ where }),
  ]);

  return { records, meta: buildMeta(total, page, limit) };
}

export async function getIncomeById(id: string) {
  const record = await prisma.income.findFirst({
    where: { id, deletedAt: null },
    include: { category: true },
  });
  if (!record)
    throw {
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Income record not found",
    };

  const attachments = await prisma.attachment.findMany({
    where: { entityType: "income", entityId: id, deletedAt: null },
  });

  return {
    ...record,
    attachments: attachments.map((a) => ({
      ...a,
      fileSize: a.fileSize.toString(),
    })),
  };
}

export async function createIncome(data: any, userId: string) {
  const txDate = new Date(data.transactionDate);
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 1);
  if (txDate > maxDate) {
    throw {
      statusCode: 422,
      code: "INVALID_DATE",
      message: "Transaction date cannot be in the future",
    };
  }

  const category = await prisma.incomeCategory.findFirst({
    where: { id: data.incomeCategoryId, deletedAt: null },
  });
  if (!category) {
    throw {
      statusCode: 400,
      code: "INVALID_CATEGORY",
      message: "Income category not found",
    };
  }

  const record = await prisma.income.create({
    data: {
      transactionDate: txDate,
      amount: data.amount,
      incomeCategoryId: data.incomeCategoryId,
      incomeSource: data.incomeSource,
      clientName: data.clientName,
      paymentMethod: data.paymentMethod,
      referenceNumber: data.referenceNumber,
      invoiceNumber: data.invoiceNumber,
      description: data.description,
      createdBy: userId,
    },
  });

  await writeAuditLog({
    userId,
    action: "INCOME_CREATED",
    entityType: "income",
    entityId: record.id,
    newValues: record,
  });

  return record;
}

export async function updateIncome(id: string, data: any, userId: string) {
  const existing = await prisma.income.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw {
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Income record not found",
    };

  const updateData: any = { ...data, updatedBy: userId };
  if (data.transactionDate)
    updateData.transactionDate = new Date(data.transactionDate);

  const record = await prisma.income.update({
    where: { id },
    data: updateData,
  });

  await writeAuditLog({
    userId,
    action: "INCOME_UPDATED",
    entityType: "income",
    entityId: id,
    oldValues: existing,
    newValues: record,
  });

  return record;
}

export async function deleteIncome(id: string, userId: string) {
  const existing = await prisma.income.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw {
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Income record not found",
    };

  await prisma.income.update({
    where: { id },
    data: { deletedAt: new Date(), updatedBy: userId },
  });

  await writeAuditLog({
    userId,
    action: "INCOME_DELETED",
    entityType: "income",
    entityId: id,
    oldValues: existing,
  });
}
