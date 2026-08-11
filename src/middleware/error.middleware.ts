import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/apiError.js";
import { sendError } from "../utils/apiResponse.js";

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("🔥 Error caught in middleware:", err);

  if (err instanceof AppError) {
    return sendError({
      res,
      statusCode: err.statusCode,
      message: err.message,
      error: err.errorDetails || {},
    });
  }

  // Handle Prisma / standard errors
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  return sendError({
    res,
    statusCode,
    message,
    error: process.env.NODE_ENV === "development" ? err : {},
  });
};
