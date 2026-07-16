import { Prisma } from "@prisma/client";
import { prisma } from "../../config/database";
import { getPagination, buildMeta } from "../../utils/pagination";
import { writeAuditLog } from "../../services/audit.service";

interface ListReminderParams {
  page?: string;
  limit?: string;
  status?: string;
  priority?: string;
  from?: string;
  to?: string;
  search?: string;
}

export async function listReminders(params: ListReminderParams) {
  const { page, limit, skip } = getPagination(params);

  const where: Prisma.ReminderWhereInput = { deletedAt: null };

  if (params.status) where.status = params.status;
  if (params.priority) where.priority = params.priority;
  if (params.from || params.to) {
    where.reminderDate = {};
    if (params.from) where.reminderDate.gte = new Date(params.from);
    if (params.to) where.reminderDate.lte = new Date(params.to);
  }
  if (params.search) {
    where.OR = [
      { title: { contains: params.search, mode: "insensitive" } },
      { description: { contains: params.search, mode: "insensitive" } },
    ];
  }

  const [records, total] = await Promise.all([
    prisma.reminder.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ reminderDate: "asc" }],
    }),
    prisma.reminder.count({ where }),
  ]);

  return { records, meta: buildMeta(total, page, limit) };
}

export async function getReminderById(id: string) {
  const record = await prisma.reminder.findFirst({
    where: { id, deletedAt: null },
  });
  if (!record)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Reminder not found" };

  const attachments = await prisma.attachment.findMany({
    where: { entityType: "reminder", entityId: id, deletedAt: null },
  });

  return { ...record, attachments };
}

export async function createReminder(data: any, userId: string) {
  const record = await prisma.reminder.create({
    data: {
      title: data.title,
      description: data.description,
      reminderDate: new Date(data.reminderDate),
      reminderTime: data.reminderTime
        ? new Date(`1970-01-01T${data.reminderTime}:00Z`)
        : null,
      priority: data.priority,
      status: data.status ?? "PENDING",
      repeat: data.repeat ?? "NONE",
      createdBy: userId,
    },
  });

  await writeAuditLog({
    userId,
    action: "REMINDER_CREATED",
    entityType: "reminder",
    entityId: record.id,
    newValues: record,
  });
  return record;
}

export async function updateReminder(id: string, data: any, userId: string) {
  const existing = await prisma.reminder.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Reminder not found" };

  const updateData: any = { ...data };
  if (data.reminderDate) updateData.reminderDate = new Date(data.reminderDate);
  if (data.reminderTime)
    updateData.reminderTime = new Date(`1970-01-01T${data.reminderTime}:00Z`);

  const record = await prisma.reminder.update({
    where: { id },
    data: updateData,
  });
  await writeAuditLog({
    userId,
    action: "REMINDER_UPDATED",
    entityType: "reminder",
    entityId: id,
    oldValues: existing,
    newValues: record,
  });
  return record;
}

export async function deleteReminder(id: string, userId: string) {
  const existing = await prisma.reminder.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Reminder not found" };

  await prisma.reminder.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
  await writeAuditLog({
    userId,
    action: "REMINDER_DELETED",
    entityType: "reminder",
    entityId: id,
    oldValues: existing,
  });
}

export async function completeReminder(id: string, userId: string) {
  const existing = await prisma.reminder.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Reminder not found" };

  const record = await prisma.reminder.update({
    where: { id },
    data: { status: "COMPLETED" },
  });
  await writeAuditLog({
    userId,
    action: "REMINDER_COMPLETED",
    entityType: "reminder",
    entityId: id,
    oldValues: existing,
    newValues: record,
  });
  return record;
}
