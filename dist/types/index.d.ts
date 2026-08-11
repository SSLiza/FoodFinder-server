import type { Request } from "express";
import { Role } from "@prisma/client";
export interface AuthUser {
    userId: string;
    email: string;
    role: Role;
}
export interface AuthenticatedRequest extends Request {
    user?: AuthUser;
}
export interface PaginationParams {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}
//# sourceMappingURL=index.d.ts.map