import { Router } from "express";
import { authGuard } from "../../middleware/authGuard";
import { login, refresh, logout } from "./auth.controller";

const router = Router();

router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", authGuard, logout);

export { router as authRouter };
