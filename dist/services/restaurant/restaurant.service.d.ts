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
        name: string;
        id: string;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        image: string | null;
    };
} & {
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    totalReviews: number;
    priceRange: string | null;
    categoryId: string;
    ownerId: string | null;
}>;
export declare const getRestaurants: (options: GetRestaurantsQuery) => Promise<{
    data: ({
        category: {
            name: string;
            id: string;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            image: string | null;
        };
        _count: {
            reviews: number;
            foods: number;
        };
    } & {
        name: string;
        id: string;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        rating: number;
        status: import("@prisma/client").$Enums.RestaurantStatus;
        description: string | null;
        address: string;
        phone: string | null;
        image: string | null;
        totalReviews: number;
        priceRange: string | null;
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
    category: {
        name: string;
        id: string;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        image: string | null;
    };
    reviews: ({
        user: {
            name: string;
            id: string;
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
    _count: {
        favorites: number;
    };
    owner: {
        name: string;
        id: string;
        email: string;
        role: import("@prisma/client").$Enums.Role;
    } | null;
    foods: {
        name: string;
        id: string;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        description: string | null;
        image: string | null;
        price: number;
    }[];
} & {
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    totalReviews: number;
    priceRange: string | null;
    categoryId: string;
    ownerId: string | null;
}>;
export declare const updateRestaurant: (id: string, data: UpdateRestaurantDTO) => Promise<{
    category: {
        name: string;
        id: string;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        image: string | null;
    };
} & {
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    totalReviews: number;
    priceRange: string | null;
    categoryId: string;
    ownerId: string | null;
}>;
export declare const deleteRestaurant: (id: string) => Promise<{
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    totalReviews: number;
    priceRange: string | null;
    categoryId: string;
    ownerId: string | null;
}>;
export declare const approveOrRejectRestaurant: (id: string, status: RestaurantStatus) => Promise<{
    category: {
        name: string;
        id: string;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        image: string | null;
    };
} & {
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    status: import("@prisma/client").$Enums.RestaurantStatus;
    description: string | null;
    address: string;
    phone: string | null;
    image: string | null;
    totalReviews: number;
    priceRange: string | null;
    categoryId: string;
    ownerId: string | null;
}>;
//# sourceMappingURL=restaurant.service.d.ts.map