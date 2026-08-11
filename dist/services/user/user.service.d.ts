import { Role } from "@prisma/client";
export declare const getUsers: (includeDeleted?: boolean) => Promise<{
    _count: {
        favorites: number;
        restaurants: number;
        reviews: number;
    };
    createdAt: Date;
    email: string;
    id: string;
    isDeleted: boolean;
    name: string;
    role: import("@prisma/client").$Enums.Role;
    updatedAt: Date;
}[]>;
export declare const getUserById: (id: string) => Promise<{
    createdAt: Date;
    email: string;
    id: string;
    isDeleted: boolean;
    name: string;
    role: import("@prisma/client").$Enums.Role;
    updatedAt: Date;
}>;
export declare const updateUser: (id: string, data: {
    name?: string;
    role?: Role;
}) => Promise<{
    createdAt: Date;
    email: string;
    id: string;
    isDeleted: boolean;
    name: string;
    role: import("@prisma/client").$Enums.Role;
    updatedAt: Date;
}>;
export declare const deleteUser: (id: string) => Promise<{
    email: string;
    id: string;
    isDeleted: boolean;
    name: string;
    role: import("@prisma/client").$Enums.Role;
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