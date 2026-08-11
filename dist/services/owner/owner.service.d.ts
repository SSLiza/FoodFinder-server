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
export declare const getOwnerRestaurants: (ownerId: string) => Promise<({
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
})[]>;
export declare const getOwnerRestaurantById: (ownerId: string, restaurantId: string) => Promise<{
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
    })[];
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
export declare const updateOwnerRestaurant: (ownerId: string, restaurantId: string, data: UpdateOwnerRestaurantDTO) => Promise<{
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
export declare const deleteOwnerRestaurant: (ownerId: string, restaurantId: string) => Promise<{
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
export declare const createOwnerFood: (ownerId: string, restaurantId: string, data: CreateOwnerFoodDTO) => Promise<{
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    restaurantId: string;
    description: string | null;
    image: string | null;
    price: number;
}>;
export declare const getOwnerFoodsByRestaurant: (ownerId: string, restaurantId: string) => Promise<{
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    restaurantId: string;
    description: string | null;
    image: string | null;
    price: number;
}[]>;
export declare const updateOwnerFood: (ownerId: string, foodId: string, data: UpdateOwnerFoodDTO) => Promise<{
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    restaurantId: string;
    description: string | null;
    image: string | null;
    price: number;
}>;
export declare const deleteOwnerFood: (ownerId: string, foodId: string) => Promise<{
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    restaurantId: string;
    description: string | null;
    image: string | null;
    price: number;
}>;
export declare const getOwnerReviews: (ownerId: string, restaurantId?: string) => Promise<({
    user: {
        name: string;
        id: string;
        email: string;
    };
    restaurant: {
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