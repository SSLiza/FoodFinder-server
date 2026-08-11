export interface ToggleFavoriteDTO {
    restaurantId?: string;
    foodId?: string;
}
export declare const toggleFavorite: (userId: string, data: ToggleFavoriteDTO) => Promise<{
    isFavorite: boolean;
    message: string;
}>;
export declare const getUserFavorites: (userId: string) => Promise<{
    restaurants: {
        favoriteId: string;
        category?: {
            name: string;
            id: string;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            image: string | null;
        } | undefined;
        name?: string | undefined;
        id?: string | undefined;
        isDeleted?: boolean | undefined;
        createdAt?: Date | undefined;
        updatedAt?: Date | undefined;
        rating?: number | undefined;
        status?: import("@prisma/client").$Enums.RestaurantStatus | undefined;
        description?: string | null | undefined;
        address?: string | undefined;
        phone?: string | null | undefined;
        image?: string | null | undefined;
        totalReviews?: number | undefined;
        priceRange?: string | null | undefined;
        categoryId?: string | undefined;
        ownerId?: string | null | undefined;
    }[];
    foods: {
        favoriteId: string;
        restaurant?: {
            name: string;
            id: string;
        } | undefined;
        name?: string | undefined;
        id?: string | undefined;
        isDeleted?: boolean | undefined;
        createdAt?: Date | undefined;
        updatedAt?: Date | undefined;
        restaurantId?: string | undefined;
        description?: string | null | undefined;
        image?: string | null | undefined;
        price?: number | undefined;
    }[];
    favoriteRestaurantIds: (string | undefined)[];
    favoriteFoodIds: (string | undefined)[];
}>;
export declare const deleteFavoriteById: (id: string, userId: string) => Promise<{
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    restaurantId: string | null;
    foodId: string | null;
}>;
//# sourceMappingURL=favorite.service.d.ts.map