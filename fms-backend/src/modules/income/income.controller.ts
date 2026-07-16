import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/authGuard";
import { createIncomeSchema, updateIncomeSchema } from "./income.validation";
import * as incomeService from "./income.service";
import { successResponse, errorResponse } from "../../utils/response";

export async function list(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { records, meta } = await incomeService.listIncome(req.query as any);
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
    const record = await incomeService.getIncomeById(req.params.id);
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
    const parsed = createIncomeSchema.safeParse(req.body);
    if (!parsed.success) {
      return errorResponse(
        res,
        400,
        "VALIDATION_ERROR",
        JSON.stringify(parsed.error.flatten()),
      );
    }
    const record = await incomeService.createIncome(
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
    const parsed = updateIncomeSchema.safeParse(req.body);
    if (!parsed.success) {
      return errorResponse(
        res,
        400,
        "VALIDATION_ERROR",
        JSON.stringify(parsed.error.flatten()),
      );
    }
    const record = await incomeService.updateIncome(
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
    await incomeService.deleteIncome(req.params.id, req.user!.userId);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function exportIncome(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { from, to, category_id, payment_method, format } = req.query as any;
    const reportService = await import("../report/report.service");
    const exportService = await import("../report/export.service");

    const records = await reportService.getIncomeReportData(
      from,
      to,
      category_id,
      payment_method,
    );
    const data = records.map((r) => ({
      date: r.transactionDate.toISOString().slice(0, 10),
      category: r.category.name,
      client: r.clientName ?? "",
      paymentMethod: r.paymentMethod,
      amount: Number(r.amount),
    }));
    const columns = [
      { key: "date", header: "Date" },
      { key: "category", header: "Category" },
      { key: "client", header: "Client" },
      { key: "paymentMethod", header: "Payment Method" },
      { key: "amount", header: "Amount" },
    ];

    if (format === "csv") {
      const csv = exportService.exportToCsv(data, columns);
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", 'attachment; filename="income.csv"');
      return res.send(csv);
    }
    if (format === "excel") {
      const buffer = await exportService.exportToExcel(data, columns, "Income");
      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      );
      res.setHeader(
        "Content-Disposition",
        'attachment; filename="income.xlsx"',
      );
      return res.send(buffer);
    }
    if (format === "pdf") {
      const buffer = await exportService.exportToPdf(
        "Income Report",
        columns,
        data,
        { from, to },
      );
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", 'attachment; filename="income.pdf"');
      return res.send(buffer);
    }
    return errorResponse(
      res,
      400,
      "INVALID_FORMAT",
      "format must be pdf, excel, or csv",
    );
  } catch (err) {
    next(err);
  }
}
