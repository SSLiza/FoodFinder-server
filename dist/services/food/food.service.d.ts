export interface CreateFoodDTO {
    name: string;
    description?: string;
    price: number;
    image?: string;
    restaurantId: string;
}
export interface UpdateFoodDTO {
    name?: string;
    description?: string;
    price?: number;
    image?: string;
    restaurantId?: string;
}
export interface GetFoodsQuery {
    search?: string;
    restaurantId?: string;
    categoryId?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
    sort?: string;
    order?: "asc" | "desc";
    includeDeleted?: boolean;
}
export declare const createFood: (data: CreateFoodDTO) => Promise<{
    restaurant: {
        name: string;
        id: string;
        categoryId: string;
    };
} & {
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
export declare const getFoods: (options: GetFoodsQuery) => Promise<{
    data: ({
        restaurant: {
            name: string;
            id: string;
            address: string;
            categoryId: string;
        };
    } & {
        name: string;
        id: string;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        description: string | null;
        image: string | null;
        price: number;
    })[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare const getFoodById: (id: string, includeDeleted?: boolean) => Promise<{
    restaurant: {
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
    };
} & {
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
export declare const updateFood: (id: string, data: UpdateFoodDTO) => Promise<{
    restaurant: {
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
    };
} & {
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
export declare const deleteFood: (id: string) => Promise<{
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
//# sourceMappingURL=food.service.d.ts.map