import { Router } from "express";
import * as attachmentController from "./attachment.controller";
import { authGuard } from "../../middleware/authGuard";
import { upload } from "../../config/multer";

const router = Router();

router.use(authGuard);

router.post("/", upload.single("file"), attachmentController.upload);
router.delete("/:id", attachmentController.remove);
router.get("/:id/download", attachmentController.download);

export default router;
