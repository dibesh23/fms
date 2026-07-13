import { Response } from "express";

export function successResponse(
  res: Response,
  data: unknown,
  statusCode = 200,
  meta?: { page: number; limit: number; total: number; totalPages: number },
) {
  return res.status(statusCode).json({
    success: true,
    data,
    ...(meta && { meta }),
  });
}

export function errorResponse(
  res: Response,
  statusCode: number,
  code: string,
  message: string,
) {
  return res.status(statusCode).json({
    success: false,
    error: { code, message },
  });
}
