import { ReviewStatus } from "@prisma/client";
export interface CreateReviewDTO {
    restaurantId: string;
    rating: number;
    comment?: string;
}
export interface UpdateReviewDTO {
    rating?: number;
    comment?: string;
    status?: ReviewStatus;
}
export declare const createReview: (userId: string, data: CreateReviewDTO) => Promise<{
    user: {
        name: string;
        id: string;
        email: string;
    };
} & {
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    comment: string | null;
    status: import("@prisma/client").$Enums.ReviewStatus;
    userId: string;
    restaurantId: string;
}>;
export declare const getReviews: (query: {
    restaurantId?: string;
    userId?: string;
    status?: string;
    page?: number;
    limit?: number;
    includeDeleted?: boolean;
}) => Promise<{
    data: ({
        user: {
            name: string;
            id: string;
            email: string;
        };
        restaurant: {
            name: string;
            id: string;
            address: string;
        };
    } & {
        id: string;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        rating: number;
        comment: string | null;
        status: import("@prisma/client").$Enums.ReviewStatus;
        userId: string;
        restaurantId: string;
    })[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare const updateReview: (id: string, userId: string, isAdmin: boolean, data: UpdateReviewDTO) => Promise<{
    user: {
        name: string;
        id: string;
        email: string;
    };
} & {
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    comment: string | null;
    status: import("@prisma/client").$Enums.ReviewStatus;
    userId: string;
    restaurantId: string;
}>;
export declare const deleteReview: (id: string, userId: string, isAdmin: boolean) => Promise<{
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    comment: string | null;
    status: import("@prisma/client").$Enums.ReviewStatus;
    userId: string;
    restaurantId: string;
}>;
//# sourceMappingURL=review.service.d.ts.map