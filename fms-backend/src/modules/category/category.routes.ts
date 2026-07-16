import { Router } from "express";
import * as categoryController from "./category.controller";
import { authGuard } from "../../middleware/authGuard";

const router = Router();

router.use(authGuard);

router.get("/income", categoryController.incomeCategories);
router.get("/expense", categoryController.expenseCategories);

export default router;
