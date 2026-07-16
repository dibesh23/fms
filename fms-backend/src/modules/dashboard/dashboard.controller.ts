import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/authGuard";
import * as dashboardService from "./dashboard.service";
import { successResponse } from "../../utils/response";

export async function kpis(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await dashboardService.getKpis();
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function incomeExpenseChart(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const period = (req.query.period as any) || "monthly";
    const data = await dashboardService.getIncomeExpenseChart(period);
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function incomeByCategory(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await dashboardService.getIncomeByCategory(
      req.query.from as string,
      req.query.to as string,
    );
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function expenseByCategory(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await dashboardService.getExpenseByCategory(
      req.query.from as string,
      req.query.to as string,
    );
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function monthlyCashFlow(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const year = req.query.year
      ? parseInt(req.query.year as string, 10)
      : new Date().getFullYear();
    const data = await dashboardService.getMonthlyCashFlow(year);
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function recentTransactions(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await dashboardService.getRecentTransactions();
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function upcomingReminders(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await dashboardService.getUpcomingReminders();
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}
