import prisma from "../../lib/prisma.js";
import { AppError } from "../../utils/apiError.js";
import { RestaurantStatus } from "@prisma/client";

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

// ----------------------------------------------------
// OWNER RESTAURANT SERVICES
// ----------------------------------------------------

export const createOwnerRestaurant = async (ownerId: string, data: CreateOwnerRestaurantDTO) => {
  const { name, description, address, phone, image, priceRange, categoryId } = data;

  if (!name || name.trim() === "") {
    throw new AppError("Restaurant name is required", 400);
  }

  if (!address || address.trim() === "") {
    throw new AppError("Restaurant address is required", 400);
  }

  if (!categoryId) {
    throw new AppError("Category ID is required", 400);
  }

  const categoryExists = await prisma.category.findFirst({
    where: { id: categoryId, isDeleted: false },
  });

  if (!categoryExists) {
    throw new AppError("Category not found", 404);
  }

  return await prisma.restaurant.create({
    data: {
      name: name.trim(),
      description: description?.trim(),
      address: address.trim(),
      phone: phone?.trim(),
      image: image?.trim(),
      priceRange: priceRange || "$$",
      status: RestaurantStatus.PENDING, // Newly created owner restaurants default to PENDING for Admin review
      ownerId,
      categoryId,
    },
    include: {
      category: true,
    },
  });
};

export const getOwnerRestaurants = async (ownerId: string) => {
  return await prisma.restaurant.findMany({
    where: { ownerId, isDeleted: false },
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      _count: {
        select: { foods: { where: { isDeleted: false } }, reviews: { where: { isDeleted: false } } },
      },
    },
  });
};

export const getOwnerRestaurantById = async (ownerId: string, restaurantId: string) => {
  const restaurant = await prisma.restaurant.findFirst({
    where: { id: restaurantId, isDeleted: false },
    include: {
      category: true,
      foods: { where: { isDeleted: false } },
      reviews: {
        where: { isDeleted: false },
        include: { user: { select: { id: true, name: true, email: true } } },
      },
    },
  });

  if (!restaurant) {
    throw new AppError("Restaurant not found", 404);
  }

  if (restaurant.ownerId !== ownerId) {
    throw new AppError("Forbidden: You do not own this restaurant", 403);
  }

  return restaurant;
};

export const updateOwnerRestaurant = async (
  ownerId: string,
  restaurantId: string,
  data: UpdateOwnerRestaurantDTO
) => {
  const restaurant = await prisma.restaurant.findFirst({
    where: { id: restaurantId, isDeleted: false },
  });

  if (!restaurant) {
    throw new AppError("Restaurant not found", 404);
  }

  if (restaurant.ownerId !== ownerId) {
    throw new AppError("Forbidden: You do not own this restaurant", 403);
  }

  return await prisma.restaurant.update({
    where: { id: restaurantId },
    data: {
      ...(data.name && { name: data.name.trim() }),
      ...(data.description !== undefined && { description: data.description?.trim() }),
      ...(data.address && { address: data.address.trim() }),
      ...(data.phone !== undefined && { phone: data.phone?.trim() }),
      ...(data.image !== undefined && { image: data.image?.trim() }),
      ...(data.priceRange && { priceRange: data.priceRange }),
      ...(data.categoryId && { categoryId: data.categoryId }),
    },
    include: { category: true },
  });
};

export const deleteOwnerRestaurant = async (ownerId: string, restaurantId: string) => {
  const restaurant = await prisma.restaurant.findFirst({
    where: { id: restaurantId, isDeleted: false },
  });

  if (!restaurant) {
    throw new AppError("Restaurant not found", 404);
  }

  if (restaurant.ownerId !== ownerId) {
    throw new AppError("Forbidden: You do not own this restaurant", 403);
  }

  return await prisma.restaurant.update({
    where: { id: restaurantId },
    data: { isDeleted: true },
  });
};

// ----------------------------------------------------
// OWNER FOOD SERVICES
// ----------------------------------------------------

export const createOwnerFood = async (
  ownerId: string,
  restaurantId: string,
  data: CreateOwnerFoodDTO
) => {
  const restaurant = await prisma.restaurant.findFirst({
    where: { id: restaurantId, isDeleted: false },
  });

  if (!restaurant) {
    throw new AppError("Restaurant not found", 404);
  }

  if (restaurant.ownerId !== ownerId) {
    throw new AppError("Forbidden: You cannot add foods to a restaurant you do not own", 403);
  }

  if (!data.name || data.name.trim() === "") {
    throw new AppError("Food name is required", 400);
  }

  if (data.price === undefined || data.price < 0) {
    throw new AppError("Valid food price is required", 400);
  }

  return await prisma.food.create({
    data: {
      name: data.name.trim(),
      description: data.description?.trim(),
      price: parseFloat(String(data.price)),
      image: data.image?.trim(),
      restaurantId,
    },
  });
};

export const getOwnerFoodsByRestaurant = async (ownerId: string, restaurantId: string) => {
  const restaurant = await prisma.restaurant.findFirst({
    where: { id: restaurantId, isDeleted: false },
  });

  if (!restaurant) {
    throw new AppError("Restaurant not found", 404);
  }

  if (restaurant.ownerId !== ownerId) {
    throw new AppError("Forbidden: You do not own this restaurant", 403);
  }

  return await prisma.food.findMany({
    where: { restaurantId, isDeleted: false },
    orderBy: { createdAt: "desc" },
  });
};

export const updateOwnerFood = async (ownerId: string, foodId: string, data: UpdateOwnerFoodDTO) => {
  const food = await prisma.food.findFirst({
    where: { id: foodId, isDeleted: false },
    include: { restaurant: true },
  });

  if (!food) {
    throw new AppError("Food item not found", 404);
  }

  if (food.restaurant.ownerId !== ownerId) {
    throw new AppError("Forbidden: You do not own the restaurant associated with this food item", 403);
  }

  return await prisma.food.update({
    where: { id: foodId },
    data: {
      ...(data.name && { name: data.name.trim() }),
      ...(data.description !== undefined && { description: data.description?.trim() }),
      ...(data.price !== undefined && { price: parseFloat(String(data.price)) }),
      ...(data.image !== undefined && { image: data.image?.trim() }),
    },
  });
};

export const deleteOwnerFood = async (ownerId: string, foodId: string) => {
  const food = await prisma.food.findFirst({
    where: { id: foodId, isDeleted: false },
    include: { restaurant: true },
  });

  if (!food) {
    throw new AppError("Food item not found", 404);
  }

  if (food.restaurant.ownerId !== ownerId) {
    throw new AppError("Forbidden: You do not own the restaurant associated with this food item", 403);
  }

  return await prisma.food.update({
    where: { id: foodId },
    data: { isDeleted: true },
  });
};

// ----------------------------------------------------
// OWNER REVIEWS & DASHBOARD
// ----------------------------------------------------

export const getOwnerReviews = async (ownerId: string, restaurantId?: string) => {
  const where: any = {
    isDeleted: false,
    restaurant: { ownerId, isDeleted: false },
  };

  if (restaurantId) {
    where.restaurantId = restaurantId;
  }

  return await prisma.review.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, name: true, email: true } },
      restaurant: { select: { id: true, name: true } },
    },
  });
};

export const getOwnerDashboardStats = async (ownerId: string) => {
  const restaurants = await prisma.restaurant.findMany({
    where: { ownerId, isDeleted: false },
    select: {
      id: true,
      status: true,
      rating: true,
      _count: {
        select: { foods: { where: { isDeleted: false } }, reviews: { where: { isDeleted: false } } },
      },
    },
  });

  const totalRestaurants = restaurants.length;
  const pendingRestaurants = restaurants.filter((r) => r.status === RestaurantStatus.PENDING).length;
  const approvedRestaurants = restaurants.filter((r) => r.status === RestaurantStatus.APPROVED).length;

  const totalFoods = restaurants.reduce((sum, r) => sum + r._count.foods, 0);
  const totalReviews = restaurants.reduce((sum, r) => sum + r._count.reviews, 0);

  const avgRating =
    totalRestaurants > 0
      ? restaurants.reduce((sum, r) => sum + r.rating, 0) / totalRestaurants
      : 0;

  return {
    totalRestaurants,
    totalFoods,
    totalReviews,
    averageRating: Math.round(avgRating * 10) / 10,
    pendingRestaurants,
    approvedRestaurants,
  };
};
