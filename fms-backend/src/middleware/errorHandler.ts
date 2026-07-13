import { Request, Response, NextFunction } from "express";
import { errorResponse } from "../utils/response";

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.error("❌ Error:", err);

  if (err.statusCode) {
    return errorResponse(res, err.statusCode, err.code || "ERROR", err.message);
  }

  return errorResponse(
    res,
    500,
    "INTERNAL_SERVER_ERROR",
    "An unexpected error occurred",
  );
}
