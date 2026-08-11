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
export declare const sendSuccess: <T>({ res, statusCode, message, data, }: ApiResponseOptions<T>) => Response<any, Record<string, any>>;
export declare const sendError: ({ res, statusCode, message, error, }: ApiErrorOptions) => Response<any, Record<string, any>>;
//# sourceMappingURL=apiResponse.d.ts.map