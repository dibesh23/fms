import { Router } from "express";
import * as expenseController from "./expense.controller";
import { authGuard } from "../../middleware/authGuard";

const router = Router();

router.use(authGuard);

router.get("/", expenseController.list);
router.get("/:id", expenseController.getOne);
router.post("/", expenseController.create);
router.patch("/:id", expenseController.update);
router.delete("/:id", expenseController.remove);

export default router;
