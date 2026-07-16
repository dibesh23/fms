import { prisma } from "../../config/database";
import { getStorageProvider } from "../../providers/storage";
import { writeAuditLog } from "../../services/audit.service";

const VALID_ENTITY_TYPES = ["income", "expense", "reminder"];

export async function uploadAttachment(
  entityType: string,
  entityId: string,
  file: Express.Multer.File,
  userId: string,
) {
  if (!VALID_ENTITY_TYPES.includes(entityType)) {
    throw {
      statusCode: 400,
      code: "INVALID_ENTITY_TYPE",
      message: "entityType must be income, expense, or reminder",
    };
  }

  const storage = getStorageProvider();
  const result = await storage.upload(file, entityType);

  const attachment = await prisma.attachment.create({
    data: {
      entityType,
      entityId,
      fileName: file.originalname,
      fileSize: BigInt(file.size),
      mimeType: file.mimetype,
      storageKey: result.storageKey,
      storageUrl: result.storageUrl,
      provider: result.provider,
      uploadedBy: userId,
    },
  });

  await writeAuditLog({
    userId,
    action: "ATTACHMENT_UPLOADED",
    entityType: "attachment",
    entityId: attachment.id,
    newValues: { ...attachment, fileSize: attachment.fileSize.toString() },
  });

  return { ...attachment, fileSize: attachment.fileSize.toString() };
}

export async function deleteAttachment(id: string, userId: string) {
  const attachment = await prisma.attachment.findFirst({
    where: { id, deletedAt: null },
  });
  if (!attachment)
    throw {
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Attachment not found",
    };

  const storage = getStorageProvider();
  await storage.delete(attachment.storageKey);

  await prisma.attachment.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  await writeAuditLog({
    userId,
    action: "ATTACHMENT_DELETED",
    entityType: "attachment",
    entityId: id,
    oldValues: { ...attachment, fileSize: attachment.fileSize.toString() },
  });
}

export async function getAttachmentById(id: string) {
  const attachment = await prisma.attachment.findFirst({
    where: { id, deletedAt: null },
  });
  if (!attachment)
    throw {
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Attachment not found",
    };
  return attachment;
}
