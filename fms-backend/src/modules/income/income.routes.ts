import { Router } from "express";
import * as incomeController from "./income.controller";
import { authGuard } from "../../middleware/authGuard";

const router = Router();

router.use(authGuard);

router.get("/", incomeController.list);
router.get("/export", incomeController.exportIncome);
router.get("/:id", incomeController.getOne);
router.post("/", incomeController.create);
router.patch("/:id", incomeController.update);
router.delete("/:id", incomeController.remove);

export default router;
