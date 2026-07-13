import { Request, Response, NextFunction } from "express";
import { loginSchema } from "./auth.validation";
import { loginUser, refreshAccessToken } from "./auth.service";
import { successResponse, errorResponse } from "../../utils/response";
import { writeAuditLog } from "../../services/audit.service";
import type { AuthRequest } from "../../middleware/authGuard";

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return errorResponse(
        res,
        400,
        "VALIDATION_ERROR",
        "Invalid email or password format",
      );
    }

    const { email, password } = parsed.data;
    const ipAddress = req.ip;
    const result = await loginUser(email, password, ipAddress);

    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return successResponse(res, {
      accessToken: result.accessToken,
      user: result.user,
    });
  } catch (err) {
    next(err);
  }
}

export async function refresh(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) {
      return errorResponse(
        res,
        401,
        "UNAUTHORIZED",
        "No refresh token provided",
      );
    }
    const result = await refreshAccessToken(token);
    return successResponse(res, result);
  } catch (err) {
    next(err);
  }
}

export async function logout(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    res.clearCookie("refreshToken");
    await writeAuditLog({
      userId: req.user?.userId,
      action: "USER_LOGOUT",
      ipAddress: req.ip,
    });
    return successResponse(res, { message: "Logged out successfully" });
  } catch (err) {
    next(err);
  }
}
