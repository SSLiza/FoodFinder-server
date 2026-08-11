import { Role } from "@prisma/client";
export interface RegisterDTO {
    name: string;
    email: string;
    password: string;
    role?: Role;
}
export interface LoginDTO {
    email: string;
    password: string;
}
export declare const registerUser: (data: RegisterDTO) => Promise<{
    user: any;
    token: string;
}>;
export declare const loginUser: (data: LoginDTO) => Promise<{
    user: any;
    token: string;
}>;
export declare const getCurrentUser: (userId: string) => Promise<any>;
//# sourceMappingURL=auth.service.d.ts.map