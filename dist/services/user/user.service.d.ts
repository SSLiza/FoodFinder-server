import { Role } from "@prisma/client";
export declare const getUsers: (includeDeleted?: boolean) => Promise<{
    name: string;
    id: string;
    email: string;
    role: import("@prisma/client").$Enums.Role;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: {
        reviews: number;
        favorites: number;
        restaurants: number;
    };
}[]>;
export declare const getUserById: (id: string) => Promise<{
    name: string;
    id: string;
    email: string;
    role: import("@prisma/client").$Enums.Role;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const updateUser: (id: string, data: {
    name?: string;
    role?: Role;
}) => Promise<{
    name: string;
    id: string;
    email: string;
    role: import("@prisma/client").$Enums.Role;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const deleteUser: (id: string) => Promise<{
    name: string;
    id: string;
    email: string;
    role: import("@prisma/client").$Enums.Role;
    isDeleted: boolean;
}>;
export declare const getAdminStats: () => Promise<{
    totalUsers: number;
    totalRestaurants: number;
    totalFoods: number;
    totalReviews: number;
    pendingRestaurants: number;
    pendingReviews: number;
}>;
//# sourceMappingURL=user.service.d.ts.map