import { RestaurantStatus } from "@prisma/client";
export interface CreateRestaurantDTO {
    name: string;
    description?: string;
    address: string;
    phone?: string;
    image?: string;
    priceRange?: string;
    categoryId: string;
    status?: RestaurantStatus;
}
export interface UpdateRestaurantDTO {
    name?: string;
    description?: string;
    address?: string;
    phone?: string;
    image?: string;
    priceRange?: string;
    categoryId?: string;
    status?: RestaurantStatus;
}
export interface GetRestaurantsQuery {
    search?: string;
    category?: string;
    location?: string;
    priceRange?: string;
    minRating?: string | number;
    status?: string;
    includeDeleted?: boolean;
    page?: string | number;
    limit?: string | number;
    sort?: string;
    order?: "asc" | "desc";
    isAdmin?: boolean;
}
export declare const createRestaurant: (data: CreateRestaurantDTO, ownerId?: string) => Promise<{
    category: {
        id: string;
        name: string;
        description: string | null;
        image: string | null;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
    };
} & {
    id: string;
    name: string;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    rating: number;
    totalReviews: number;
    priceRange: string | null;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    categoryId: string;
    ownerId: string | null;
}>;
export declare const getRestaurants: (options: GetRestaurantsQuery) => Promise<{
    data: ({
        _count: {
            foods: number;
            reviews: number;
        };
        category: {
            id: string;
            name: string;
            description: string | null;
            image: string | null;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        name: string;
        description: string | null;
        address: string;
        phone: string | null;
        image: string | null;
        rating: number;
        totalReviews: number;
        priceRange: string | null;
        status: import("@prisma/client").$Enums.RestaurantStatus;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        categoryId: string;
        ownerId: string | null;
    })[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare const getRestaurantById: (id: string, isAdmin?: boolean) => Promise<{
    _count: {
        favorites: number;
    };
    category: {
        id: string;
        name: string;
        description: string | null;
        image: string | null;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
    };
    foods: {
        id: string;
        name: string;
        description: string | null;
        price: number;
        image: string | null;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
    }[];
    owner: {
        email: string;
        id: string;
        name: string;
        role: import("@prisma/client").$Enums.Role;
    } | null;
    reviews: ({
        user: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        rating: number;
        comment: string | null;
        status: import("@prisma/client").$Enums.ReviewStatus;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        restaurantId: string;
    })[];
} & {
    id: string;
    name: string;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    rating: number;
    totalReviews: number;
    priceRange: string | null;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    categoryId: string;
    ownerId: string | null;
}>;
export declare const updateRestaurant: (id: string, data: UpdateRestaurantDTO) => Promise<{
    category: {
        id: string;
        name: string;
        description: string | null;
        image: string | null;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
    };
} & {
    id: string;
    name: string;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    rating: number;
    totalReviews: number;
    priceRange: string | null;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    categoryId: string;
    ownerId: string | null;
}>;
export declare const deleteRestaurant: (id: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    rating: number;
    totalReviews: number;
    priceRange: string | null;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    categoryId: string;
    ownerId: string | null;
}>;
export declare const approveOrRejectRestaurant: (id: string, status: RestaurantStatus) => Promise<{
    category: {
        id: string;
        name: string;
        description: string | null;
        image: string | null;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
    };
} & {
    id: string;
    name: string;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    rating: number;
    totalReviews: number;
    priceRange: string | null;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    categoryId: string;
    ownerId: string | null;
}>;
//# sourceMappingURL=restaurant.service.d.ts.map