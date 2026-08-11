import prisma from "../../lib/prisma.js";
import { AppError } from "../../utils/apiError.js";
import { Role } from "@prisma/client";
export const getUsers = async (includeDeleted = false) => {
    const where = {};
    if (!includeDeleted)
        where.isDeleted = false;
    const users = await prisma.user.findMany({
        where,
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isDeleted: true,
            createdAt: true,
            updatedAt: true,
            _count: {
                select: { reviews: true, favorites: true, restaurants: true },
            },
        },
    });
    return users;
};
export const getUserById = async (id) => {
    const user = await prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isDeleted: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    if (!user) {
        throw new AppError("User not found", 404);
    }
    return user;
};
export const updateUser = async (id, data) => {
    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
        throw new AppError("User not found", 404);
    }
    const updated = await prisma.user.update({
        where: { id },
        data: {
            ...(data.name && { name: data.name.trim() }),
            ...(data.role && { role: data.role }),
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isDeleted: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    return updated;
};
export const deleteUser = async (id) => {
    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
        throw new AppError("User not found", 404);
    }
    return await prisma.user.update({
        where: { id },
        data: { isDeleted: true },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isDeleted: true,
        },
    });
};
export const getAdminStats = async () => {
    const [totalUsers, totalRestaurants, totalFoods, totalReviews, pendingRestaurants, pendingReviews,] = await Promise.all([
        prisma.user.count({ where: { isDeleted: false } }),
        prisma.restaurant.count({ where: { isDeleted: false } }),
        prisma.food.count({ where: { isDeleted: false } }),
        prisma.review.count({ where: { isDeleted: false } }),
        prisma.restaurant.count({ where: { status: "PENDING", isDeleted: false } }),
        prisma.review.count({ where: { status: "PENDING", isDeleted: false } }),
    ]);
    return {
        totalUsers,
        totalRestaurants,
        totalFoods,
        totalReviews,
        pendingRestaurants,
        pendingReviews,
    };
};
//# sourceMappingURL=user.service.js.map