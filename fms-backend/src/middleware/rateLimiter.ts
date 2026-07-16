import rateLimit from "express-rate-limit";
import { errorResponse } from "../utils/response";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // 300 requests per window per IP
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    errorResponse(
      res,
      429,
      "TOO_MANY_REQUESTS",
      "Too many requests, please try again later",
    );
  },
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // stricter limit on login to slow brute-force attempts
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    errorResponse(
      res,
      429,
      "TOO_MANY_REQUESTS",
      "Too many login attempts, please try again later",
    );
  },
});
