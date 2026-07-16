import { Router } from "express";
import * as reminderController from "./reminder.controller";
import { authGuard } from "../../middleware/authGuard";

const router = Router();

router.use(authGuard);

router.get("/", reminderController.list);
router.get("/:id", reminderController.getOne);
router.post("/", reminderController.create);
router.patch("/:id", reminderController.update);
router.delete("/:id", reminderController.remove);
router.patch("/:id/complete", reminderController.complete);

export default router;
