import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/authGuard";
import * as categoryService from "./category.service";
import { successResponse } from "../../utils/response";

export async function incomeCategories(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await categoryService.listIncomeCategories();
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function expenseCategories(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await categoryService.listExpenseCategories();
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}
