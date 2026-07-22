import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/authGuard";
import { changePasswordSchema } from "./user.validation";
import * as userService from "./user.service";
import { successResponse, errorResponse } from "../../utils/response";

export async function getProfile(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const profile = await userService.getUserProfile(req.user!.userId);
    return successResponse(res, profile);
  } catch (err) {
    next(err);
  }
}

export async function updatePassword(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return errorResponse(
        res,
        400,
        "VALIDATION_ERROR",
        JSON.stringify(parsed.error.flatten()),
      );
    }
    await userService.changePassword(
      req.user!.userId,
      parsed.data.currentPassword,
      parsed.data.newPassword,
    );
    return successResponse(res, { message: "Password updated successfully" });
  } catch (err) {
    next(err);
  }
}
