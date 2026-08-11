import prisma from "../../lib/prisma.js";
import { AppError } from "../../utils/apiError.js";
export const toggleFavorite = async (userId, data) => {
    const { restaurantId, foodId } = data;
    if (!restaurantId && !foodId) {
        throw new AppError("Either restaurantId or foodId is required", 400);
    }
    // Check if existing favorite record exists for this user and item
    const existing = await prisma.favorite.findFirst({
        where: {
            userId,
            ...(restaurantId ? { restaurantId } : {}),
            ...(foodId ? { foodId } : {}),
        },
    });
    if (existing) {
        if (!existing.isDeleted) {
            // Unfavorite (soft delete)
            await prisma.favorite.update({
                where: { id: existing.id },
                data: { isDeleted: true },
            });
            return { isFavorite: false, message: "Removed from favorites" };
        }
        else {
            // Reactivate favorite
            await prisma.favorite.update({
                where: { id: existing.id },
                data: { isDeleted: false },
            });
            return { isFavorite: true, message: "Added to favorites" };
        }
    }
    // Create new favorite
    await prisma.favorite.create({
        data: {
            userId,
            restaurantId: restaurantId || null,
            foodId: foodId || null,
            isDeleted: false,
        },
    });
    return { isFavorite: true, message: "Added to favorites" };
};
export const getUserFavorites = async (userId) => {
    const favorites = await prisma.favorite.findMany({
        where: { userId, isDeleted: false },
        orderBy: { createdAt: "desc" },
        include: {
            restaurant: {
                include: { category: true },
            },
            food: {
                include: {
                    restaurant: { select: { id: true, name: true } },
                },
            },
        },
    });
    const restaurants = favorites
        .filter((f) => f.restaurant && !f.restaurant.isDeleted)
        .map((f) => ({ ...f.restaurant, favoriteId: f.id }));
    const foods = favorites
        .filter((f) => f.food && !f.food.isDeleted)
        .map((f) => ({ ...f.food, favoriteId: f.id }));
    return {
        restaurants,
        foods,
        favoriteRestaurantIds: restaurants.map((r) => r.id),
        favoriteFoodIds: foods.map((f) => f.id),
    };
};
export const deleteFavoriteById = async (id, userId) => {
    const existing = await prisma.favorite.findFirst({
        where: { id, userId, isDeleted: false },
    });
    if (!existing) {
        throw new AppError("Favorite record not found", 404);
    }
    return await prisma.favorite.update({
        where: { id },
        data: { isDeleted: true },
    });
};
//# sourceMappingURL=favorite.service.js.map