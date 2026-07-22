import { Router } from "express";
import * as userController from "./user.controller";
import { authGuard } from "../../middleware/authGuard";

const router = Router();

router.use(authGuard);

router.get("/me", userController.getProfile);
router.patch("/me/password", userController.updatePassword);

export default router;
