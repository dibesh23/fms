import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/authGuard";
import { createExpenseSchema, updateExpenseSchema } from "./expense.validation";
import * as expenseService from "./expense.service";
import { successResponse, errorResponse } from "../../utils/response";

export async function list(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { records, meta } = await expenseService.listExpense(
      req.query as any,
    );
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
    const record = await expenseService.getExpenseById(req.params.id);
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
    const parsed = createExpenseSchema.safeParse(req.body);
    if (!parsed.success) {
      return errorResponse(
        res,
        400,
        "VALIDATION_ERROR",
        JSON.stringify(parsed.error.flatten()),
      );
    }
    const record = await expenseService.createExpense(
      parsed.data,
      req.user!.userId,
    );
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
    const parsed = updateExpenseSchema.safeParse(req.body);
    if (!parsed.success) {
      return errorResponse(
        res,
        400,
        "VALIDATION_ERROR",
        JSON.stringify(parsed.error.flatten()),
      );
    }
    const record = await expenseService.updateExpense(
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
    await expenseService.deleteExpense(req.params.id, req.user!.userId);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}
