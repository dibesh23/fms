import { Router } from "express";
import * as reportController from "./report.controller";
import { authGuard } from "../../middleware/authGuard";

const router = Router();

router.use(authGuard);

router.get("/income", reportController.incomeReport);
router.get("/expense", reportController.expenseReport);
router.get("/profit-loss", reportController.profitLossReport);
router.get("/category-income", reportController.categoryIncomeReport);
router.get("/category-expense", reportController.categoryExpenseReport);
router.get("/monthly-summary", reportController.monthlySummaryReport);
router.get("/yearly-summary", reportController.yearlySummaryReport);

export default router;
