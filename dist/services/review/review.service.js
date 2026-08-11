import prisma from "../../lib/prisma.js";
import { AppError } from "../../utils/apiError.js";
import { ReviewStatus } from "@prisma/client";
const recalculateRestaurantRating = async (restaurantId) => {
    const reviews = await prisma.review.findMany({
        where: {
            restaurantId,
            isDeleted: false,
            status: ReviewStatus.APPROVED,
        },
        select: { rating: true },
    });
    const totalReviews = reviews.length;
    const avgRating = totalReviews > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
        : 0;
    await prisma.restaurant.update({
        where: { id: restaurantId },
        data: {
            rating: Math.round(avgRating * 10) / 10,
            totalReviews,
        },
    });
};
export const createReview = async (userId, data) => {
    const { restaurantId, rating, comment } = data;
    if (!restaurantId) {
        throw new AppError("Restaurant ID is required", 400);
    }
    if (!rating || rating < 1 || rating > 5) {
        throw new AppError("Rating must be an integer between 1 and 5", 400);
    }
    const restaurantExists = await prisma.restaurant.findFirst({
        where: { id: restaurantId, isDeleted: false },
    });
    if (!restaurantExists) {
        throw new AppError("Restaurant not found", 404);
    }
    const existingUserReview = await prisma.review.findFirst({
        where: { userId, restaurantId, isDeleted: false },
    });
    if (existingUserReview) {
        throw new AppError("You have already submitted a review for this restaurant", 400);
    }
    const review = await prisma.review.create({
        data: {
            userId,
            restaurantId,
            rating: Math.floor(rating),
            comment: comment?.trim() || null,
            status: ReviewStatus.APPROVED,
        },
        include: {
            user: {
                select: { id: true, name: true, email: true },
            },
        },
    });
    await recalculateRestaurantRating(restaurantId);
    return review;
};
export const getReviews = async (query) => {
    const page = Math.max(1, query.page || 1);
    const limit = Math.max(1, Math.min(100, query.limit || 20));
    const skip = (page - 1) * limit;
    const where = {};
    if (!query.includeDeleted)
        where.isDeleted = false;
    if (query.restaurantId)
        where.restaurantId = query.restaurantId;
    if (query.userId)
        where.userId = query.userId;
    if (query.status && query.status !== "ALL") {
        where.status = query.status;
    }
    else if (!query.includeDeleted) {
        where.status = ReviewStatus.APPROVED;
    }
    const [reviews, total] = await Promise.all([
        prisma.review.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: "desc" },
            include: {
                user: {
                    select: { id: true, name: true, email: true },
                },
                restaurant: {
                    select: { id: true, name: true, address: true },
                },
            },
        }),
        prisma.review.count({ where }),
    ]);
    return {
        data: reviews,
        meta: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
};
export const updateReview = async (id, userId, isAdmin, data) => {
    const existing = await prisma.review.findFirst({
        where: { id, isDeleted: false },
    });
    if (!existing) {
        throw new AppError("Review not found", 404);
    }
    if (!isAdmin && existing.userId !== userId) {
        throw new AppError("Forbidden. You can only edit your own reviews", 403);
    }
    if (data.rating !== undefined && (data.rating < 1 || data.rating > 5)) {
        throw new AppError("Rating must be between 1 and 5", 400);
    }
    const updated = await prisma.review.update({
        where: { id },
        data: {
            ...(data.rating !== undefined && { rating: Math.floor(data.rating) }),
            ...(data.comment !== undefined && { comment: data.comment?.trim() }),
            ...(isAdmin && data.status && { status: data.status }),
        },
        include: {
            user: {
                select: { id: true, name: true, email: true },
            },
        },
    });
    await recalculateRestaurantRating(existing.restaurantId);
    return updated;
};
export const deleteReview = async (id, userId, isAdmin) => {
    const existing = await prisma.review.findFirst({
        where: { id, isDeleted: false },
    });
    if (!existing) {
        throw new AppError("Review not found", 404);
    }
    if (!isAdmin && existing.userId !== userId) {
        throw new AppError("Forbidden. You can only delete your own reviews", 403);
    }
    const deleted = await prisma.review.update({
        where: { id },
        data: { isDeleted: true },
    });
    await recalculateRestaurantRating(existing.restaurantId);
    return deleted;
};
//# sourceMappingURL=review.service.js.map