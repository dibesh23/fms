import { Prisma } from "@prisma/client";
import { prisma } from "../../config/database";
import { getPagination, buildMeta } from "../../utils/pagination";
import { writeAuditLog } from "../../services/audit.service";

interface ListNoteParams {
  page?: string;
  limit?: string;
  search?: string;
  is_pinned?: string;
  is_archived?: string;
}

export async function listNotes(params: ListNoteParams) {
  const { page, limit, skip } = getPagination(params);

  const where: Prisma.NoteWhereInput = { deletedAt: null };

  if (params.is_pinned !== undefined)
    where.isPinned = params.is_pinned === "true";
  if (params.is_archived !== undefined) {
    where.isArchived = params.is_archived === "true";
  } else {
    where.isArchived = false; // default excludes archived per SRS Section 12
  }
  if (params.search) {
    where.OR = [
      { title: { contains: params.search, mode: "insensitive" } },
      { description: { contains: params.search, mode: "insensitive" } },
    ];
  }

  const [records, total] = await Promise.all([
    prisma.note.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    }),
    prisma.note.count({ where }),
  ]);

  return { records, meta: buildMeta(total, page, limit) };
}

export async function getNoteById(id: string) {
  const record = await prisma.note.findFirst({
    where: { id, deletedAt: null },
  });
  if (!record)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Note not found" };
  return record;
}

export async function createNote(data: any, userId: string) {
  const record = await prisma.note.create({
    data: { ...data, createdBy: userId },
  });
  await writeAuditLog({
    userId,
    action: "NOTE_CREATED",
    entityType: "note",
    entityId: record.id,
    newValues: record,
  });
  return record;
}

export async function updateNote(id: string, data: any, userId: string) {
  const existing = await prisma.note.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Note not found" };

  const record = await prisma.note.update({ where: { id }, data });
  await writeAuditLog({
    userId,
    action: "NOTE_UPDATED",
    entityType: "note",
    entityId: id,
    oldValues: existing,
    newValues: record,
  });
  return record;
}

export async function deleteNote(id: string, userId: string) {
  const existing = await prisma.note.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Note not found" };

  await prisma.note.update({ where: { id }, data: { deletedAt: new Date() } });
  await writeAuditLog({
    userId,
    action: "NOTE_DELETED",
    entityType: "note",
    entityId: id,
    oldValues: existing,
  });
}

export async function togglePin(id: string, isPinned: boolean, userId: string) {
  const existing = await prisma.note.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Note not found" };
  return prisma.note.update({ where: { id }, data: { isPinned } });
}

export async function toggleArchive(
  id: string,
  isArchived: boolean,
  userId: string,
) {
  const existing = await prisma.note.findFirst({
    where: { id, deletedAt: null },
  });
  if (!existing)
    throw { statusCode: 404, code: "NOT_FOUND", message: "Note not found" };
  return prisma.note.update({ where: { id }, data: { isArchived } });
}
