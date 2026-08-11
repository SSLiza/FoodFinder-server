import type { Response } from "express";

export interface ApiResponseOptions<T = any> {
  res: Response;
  statusCode?: number;
  message: string;
  data?: T;
}

export interface ApiErrorOptions {
  res: Response;
  statusCode?: number;
  message: string;
  error?: any;
}

export const sendSuccess = <T>({
  res,
  statusCode = 200,
  message,
  data = null as unknown as T,
}: ApiResponseOptions<T>) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = ({
  res,
  statusCode = 500,
  message,
  error = {},
}: ApiErrorOptions) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error,
  });
};
