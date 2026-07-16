import { Router } from "express";
import * as dashboardController from "./dashboard.controller";
import { authGuard } from "../../middleware/authGuard";

const router = Router();

router.use(authGuard);

router.get("/kpis", dashboardController.kpis);
router.get("/chart/income-expense", dashboardController.incomeExpenseChart);
router.get("/chart/income-by-category", dashboardController.incomeByCategory);
router.get("/chart/expense-by-category", dashboardController.expenseByCategory);
router.get("/chart/monthly-cash-flow", dashboardController.monthlyCashFlow);
router.get("/recent-transactions", dashboardController.recentTransactions);
router.get("/upcoming-reminders", dashboardController.upcomingReminders);

export default router;
