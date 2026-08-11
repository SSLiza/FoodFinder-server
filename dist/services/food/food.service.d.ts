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
        categoryId: string;
        id: string;
        name: string;
    };
} & {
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
export declare const getFoods: (options: GetFoodsQuery) => Promise<{
    data: ({
        restaurant: {
            address: string;
            categoryId: string;
            id: string;
            name: string;
        };
    } & {
        id: string;
        name: string;
        description: string | null;
        price: number;
        image: string | null;
        isDeleted: boolean;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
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
    };
} & {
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
export declare const updateFood: (id: string, data: UpdateFoodDTO) => Promise<{
    restaurant: {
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
    };
} & {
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
export declare const deleteFood: (id: string) => Promise<{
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
//# sourceMappingURL=food.service.d.ts.map