import { Router } from "express";
import * as noteController from "./note.controller";
import { authGuard } from "../../middleware/authGuard";

const router = Router();

router.use(authGuard);

router.get("/", noteController.list);
router.get("/:id", noteController.getOne);
router.post("/", noteController.create);
router.patch("/:id", noteController.update);
router.delete("/:id", noteController.remove);
router.patch("/:id/pin", noteController.pin);
router.patch("/:id/archive", noteController.archive);

export default router;
