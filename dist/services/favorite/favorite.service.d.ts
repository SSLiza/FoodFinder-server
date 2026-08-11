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
        id?: string | undefined;
        name?: string | undefined;
        description?: string | null | undefined;
        address?: string | undefined;
        phone?: string | null | undefined;
        image?: string | null | undefined;
        rating?: number | undefined;
        totalReviews?: number | undefined;
        priceRange?: string | null | undefined;
        status?: import("@prisma/client").$Enums.RestaurantStatus | undefined;
        isDeleted?: boolean | undefined;
        createdAt?: Date | undefined;
        updatedAt?: Date | undefined;
        categoryId?: string | undefined;
        ownerId?: string | null | undefined;
        favoriteId: string;
        category?: {
            id: string;
            name: string;
            description: string | null;
            image: string | null;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
        } | undefined;
    }[];
    foods: {
        id?: string | undefined;
        name?: string | undefined;
        description?: string | null | undefined;
        price?: number | undefined;
        image?: string | null | undefined;
        isDeleted?: boolean | undefined;
        createdAt?: Date | undefined;
        updatedAt?: Date | undefined;
        restaurantId?: string | undefined;
        favoriteId: string;
        restaurant?: {
            id: string;
            name: string;
        } | undefined;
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