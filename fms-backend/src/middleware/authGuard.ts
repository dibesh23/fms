import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import { errorResponse } from "../utils/response";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export function authGuard(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return errorResponse(
      res,
      401,
      "UNAUTHORIZED",
      "No access token provided",
    );
  }

  const token = authHeader.slice(7);

  try {
    const payload = verifyAccessToken(token);
    req.user = { userId: payload.userId, email: payload.email };
    next();
  } catch {
    return errorResponse(
      res,
      401,
      "UNAUTHORIZED",
      "Invalid or expired access token",
    );
  }
}
