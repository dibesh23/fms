import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/authGuard";
import { createNoteSchema, updateNoteSchema } from "./note.validation";
import * as noteService from "./note.service";
import { successResponse, errorResponse } from "../../utils/response";

export async function list(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { records, meta } = await noteService.listNotes(req.query as any);
    return successResponse(res, records, 200, meta);
  } catch (err) {
    next(err);
  }
}

export async function getOne(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const record = await noteService.getNoteById(req.params.id);
    return successResponse(res, record);
  } catch (err) {
    next(err);
  }
}

export async function create(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = createNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      return errorResponse(
        res,
        400,
        "VALIDATION_ERROR",
        JSON.stringify(parsed.error.flatten()),
      );
    }
    const record = await noteService.createNote(parsed.data, req.user!.userId);
    return successResponse(res, record, 201);
  } catch (err) {
    next(err);
  }
}

export async function update(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = updateNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      return errorResponse(
        res,
        400,
        "VALIDATION_ERROR",
        JSON.stringify(parsed.error.flatten()),
      );
    }
    const record = await noteService.updateNote(
      req.params.id,
      parsed.data,
      req.user!.userId,
    );
    return successResponse(res, record);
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
    await noteService.deleteNote(req.params.id, req.user!.userId);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function pin(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const record = await noteService.togglePin(
      req.params.id,
      req.body.isPinned,
      req.user!.userId,
    );
    return successResponse(res, record);
  } catch (err) {
    next(err);
  }
}

export async function archive(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const record = await noteService.toggleArchive(
      req.params.id,
      req.body.isArchived,
      req.user!.userId,
    );
    return successResponse(res, record);
  } catch (err) {
    next(err);
  }
}
