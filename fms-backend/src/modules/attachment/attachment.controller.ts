import { Response, NextFunction } from "express";
import path from "path";
import { AuthRequest } from "../../middleware/authGuard";
import * as attachmentService from "./attachment.service";
import { successResponse, errorResponse } from "../../utils/response";
import { env } from "../../config/env";

export async function upload(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { entityType, entityId } = req.body;
    if (!req.file) {
      return errorResponse(res, 400, "NO_FILE", "No file uploaded");
    }
    const record = await attachmentService.uploadAttachment(
      entityType,
      entityId,
      req.file,
      req.user!.userId,
    );
    return successResponse(res, record, 201);
  } catch (err) {
    next(err);
  }
}

export async function remove(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    await attachmentService.deleteAttachment(req.params.id, req.user!.userId);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function download(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const attachment = await attachmentService.getAttachmentById(req.params.id);
    const filePath = path.join(
      process.cwd(),
      env.LOCAL_UPLOAD_PATH,
      attachment.storageKey,
    );
    return res.download(filePath, attachment.fileName);
  } catch (err) {
    next(err);
  }
}
