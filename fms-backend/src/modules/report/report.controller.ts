import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/authGuard";
import * as reportService from "./report.service";
import * as exportService from "./export.service";
import { successResponse, errorResponse } from "../../utils/response";
import { writeAuditLog } from "../../services/audit.service";
import { formatNPR, formatDate } from "../../utils/formatters";

async function handleExport(
  res: Response,
  format: string,
  data: any[],
  columns: { key: string; header: string; width?: number }[],
  title: string,
  filename: string,
  meta?: { from?: string; to?: string },
) {
  if (format === "csv") {
    const csv = exportService.exportToCsv(data, columns);
    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${filename}.csv"`,
    );
    return res.send(csv);
  }
  if (format === "excel") {
    const buffer = await exportService.exportToExcel(data, columns, title);
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${filename}.xlsx"`,
    );
    return res.send(buffer);
  }
  if (format === "pdf") {
    const buffer = await exportService.exportToPdf(title, columns, data, meta);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${filename}.pdf"`,
    );
    return res.send(buffer);
  }
  return null;
}

export async function incomeReport(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { from, to, category_id, payment_method, format } = req.query as any;
    const records = await reportService.getIncomeReportData(
      from,
      to,
      category_id,
      payment_method,
    );

    const data = records.map((r) => ({
      date: formatDate(r.transactionDate),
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

    if (format && format !== "json") {
      await writeAuditLog({
        userId: req.user!.userId,
        action: "REPORT_EXPORTED",
        entityType: "income_report",
      });
      const result = await handleExport(
        res,
        format,
        data,
        columns,
        "Income Report",
        "income-report",
        { from, to },
      );
      if (result !== null) return result;
    }

    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function expenseReport(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { from, to, category_id, payment_method, format } = req.query as any;
    const records = await reportService.getExpenseReportData(
      from,
      to,
      category_id,
      payment_method,
    );

    const data = records.map((r) => ({
      date: formatDate(r.expenseDate),
      category: r.category.name,
      vendor: r.vendorName ?? "",
      paymentMethod: r.paymentMethod,
      amount: Number(r.amount),
    }));

    const columns = [
      { key: "date", header: "Date" },
      { key: "category", header: "Category" },
      { key: "vendor", header: "Vendor" },
      { key: "paymentMethod", header: "Payment Method" },
      { key: "amount", header: "Amount" },
    ];

    if (format && format !== "json") {
      await writeAuditLog({
        userId: req.user!.userId,
        action: "REPORT_EXPORTED",
        entityType: "expense_report",
      });
      const result = await handleExport(
        res,
        format,
        data,
        columns,
        "Expense Report",
        "expense-report",
        { from, to },
      );
      if (result !== null) return result;
    }

    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function profitLossReport(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { from, to, format } = req.query as any;
    const data = await reportService.getProfitLossData(from, to);

    if (format && format !== "json") {
      await writeAuditLog({
        userId: req.user!.userId,
        action: "REPORT_EXPORTED",
        entityType: "profit_loss_report",
      });
      const columns = [
        { key: "label", header: "Metric" },
        { key: "value", header: "Amount" },
      ];
      const rows = [
        { label: "Total Income", value: data.totalIncome },
        { label: "Total Expense", value: data.totalExpense },
        { label: "Net Profit/Loss", value: data.netProfit },
      ];
      const result = await handleExport(
        res,
        format,
        rows,
        columns,
        "Profit & Loss Report",
        "profit-loss-report",
        { from, to },
      );
      if (result !== null) return result;
    }

    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function categoryIncomeReport(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { from, to, format } = req.query as any;
    const data = await reportService.getCategoryIncomeData(from, to);

    const columns = [
      { key: "category", header: "Category" },
      { key: "transactionCount", header: "Transaction Count" },
      { key: "totalAmount", header: "Total Amount" },
      { key: "percentage", header: "% Share" },
    ];

    if (format && format !== "json") {
      await writeAuditLog({
        userId: req.user!.userId,
        action: "REPORT_EXPORTED",
        entityType: "category_income_report",
      });
      const result = await handleExport(
        res,
        format,
        data,
        columns,
        "Category Income Report",
        "category-income-report",
        { from, to },
      );
      if (result !== null) return result;
    }

    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function categoryExpenseReport(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { from, to, format } = req.query as any;
    const data = await reportService.getCategoryExpenseData(from, to);

    const columns = [
      { key: "category", header: "Category" },
      { key: "transactionCount", header: "Transaction Count" },
      { key: "totalAmount", header: "Total Amount" },
      { key: "percentage", header: "% Share" },
    ];

    if (format && format !== "json") {
      await writeAuditLog({
        userId: req.user!.userId,
        action: "REPORT_EXPORTED",
        entityType: "category_expense_report",
      });
      const result = await handleExport(
        res,
        format,
        data,
        columns,
        "Category Expense Report",
        "category-expense-report",
        { from, to },
      );
      if (result !== null) return result;
    }

    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function monthlySummaryReport(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { from, to, format } = req.query as any;
    const data = await reportService.getMonthlySummaryData(from, to);

    const columns = [
      { key: "month", header: "Month" },
      { key: "income", header: "Income" },
      { key: "expense", header: "Expense" },
      { key: "netProfit", header: "Net Profit" },
    ];

    if (format && format !== "json") {
      await writeAuditLog({
        userId: req.user!.userId,
        action: "REPORT_EXPORTED",
        entityType: "monthly_summary_report",
      });
      const result = await handleExport(
        res,
        format,
        data,
        columns,
        "Monthly Summary Report",
        "monthly-summary-report",
        { from, to },
      );
      if (result !== null) return result;
    }

    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function yearlySummaryReport(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { year, format } = req.query as any;
    const targetYear = year ? parseInt(year, 10) : new Date().getFullYear();
    const data = await reportService.getYearlySummaryData(targetYear);

    if (format && format !== "json") {
      await writeAuditLog({
        userId: req.user!.userId,
        action: "REPORT_EXPORTED",
        entityType: "yearly_summary_report",
      });
      const columns = [
        { key: "month", header: "Month" },
        { key: "income", header: "Income" },
        { key: "expense", header: "Expense" },
        { key: "netProfit", header: "Net Profit" },
      ];
      const result = await handleExport(
        res,
        format,
        data.monthlyBreakdown,
        columns,
        `Yearly Summary Report ${targetYear}`,
        "yearly-summary-report",
        { from: `${targetYear}-01-01`, to: `${targetYear}-12-31` },
      );
      if (result !== null) return result;
    }

    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}
