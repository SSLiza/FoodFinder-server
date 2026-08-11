export interface CreateOwnerRestaurantDTO {
    name: string;
    description?: string;
    address: string;
    phone?: string;
    image?: string;
    priceRange?: string;
    categoryId: string;
}
export interface UpdateOwnerRestaurantDTO {
    name?: string;
    description?: string;
    address?: string;
    phone?: string;
    image?: string;
    priceRange?: string;
    categoryId?: string;
}
export interface CreateOwnerFoodDTO {
    name: string;
    description?: string;
    price: number;
    image?: string;
}
export interface UpdateOwnerFoodDTO {
    name?: string;
    description?: string;
    price?: number;
    image?: string;
}
export declare const createOwnerRestaurant: (ownerId: string, data: CreateOwnerRestaurantDTO) => Promise<{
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
export declare const getOwnerRestaurants: (ownerId: string) => Promise<({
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
})[]>;
export declare const getOwnerRestaurantById: (ownerId: string, restaurantId: string) => Promise<{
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
    reviews: ({
        user: {
            email: string;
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
export declare const updateOwnerRestaurant: (ownerId: string, restaurantId: string, data: UpdateOwnerRestaurantDTO) => Promise<{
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
export declare const deleteOwnerRestaurant: (ownerId: string, restaurantId: string) => Promise<{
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
export declare const createOwnerFood: (ownerId: string, restaurantId: string, data: CreateOwnerFoodDTO) => Promise<{
    id: string;
    name: string;
    description: string | null;
    price: number;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    restaurantId: string;
}>;
export declare const getOwnerFoodsByRestaurant: (ownerId: string, restaurantId: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    price: number;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    restaurantId: string;
}[]>;
export declare const updateOwnerFood: (ownerId: string, foodId: string, data: UpdateOwnerFoodDTO) => Promise<{
    id: string;
    name: string;
    description: string | null;
    price: number;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    restaurantId: string;
}>;
export declare const deleteOwnerFood: (ownerId: string, foodId: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    price: number;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    restaurantId: string;
}>;
export declare const getOwnerReviews: (ownerId: string, restaurantId?: string) => Promise<({
    restaurant: {
        id: string;
        name: string;
    };
    user: {
        email: string;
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
})[]>;
export declare const getOwnerDashboardStats: (ownerId: string) => Promise<{
    totalRestaurants: number;
    totalFoods: number;
    totalReviews: number;
    averageRating: number;
    pendingRestaurants: number;
    approvedRestaurants: number;
}>;
//# sourceMappingURL=owner.service.d.ts.map