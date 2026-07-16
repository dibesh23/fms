import { Router } from "express";
import { authGuard } from "../../middleware/authGuard";
import { login, refresh, logout } from "./auth.controller";
import { loginLimiter } from "../../middleware/rateLimiter";

const router = Router();

router.post("/login", loginLimiter, login);
router.post("/refresh", refresh);
router.post("/logout", authGuard, logout);

export { router as authRouter };
