import prisma from "../../lib/prisma.js";
import { AppError } from "../../utils/apiError.js";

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

export const createFood = async (data: CreateFoodDTO) => {
  const { name, description, price, image, restaurantId } = data;

  if (!name || name.trim() === "") {
    throw new AppError("Food name is required", 400);
  }

  if (price === undefined || price < 0) {
    throw new AppError("Valid price is required", 400);
  }

  if (!restaurantId) {
    throw new AppError("Restaurant ID is required", 400);
  }

  const restaurantExists = await prisma.restaurant.findFirst({
    where: { id: restaurantId, isDeleted: false },
  });

  if (!restaurantExists) {
    throw new AppError("Restaurant not found", 404);
  }

  return await prisma.food.create({
    data: {
      name: name.trim(),
      description: description?.trim(),
      price: parseFloat(String(price)),
      image: image?.trim(),
      restaurantId,
    },
    include: {
      restaurant: {
        select: { id: true, name: true, categoryId: true },
      },
    },
  });
};

export const getFoods = async (options: GetFoodsQuery) => {
  const page = Math.max(1, options.page || 1);
  const limit = Math.max(1, Math.min(100, options.limit || 12));
  const skip = (page - 1) * limit;

  const where: any = {};
  if (!options.includeDeleted) {
    where.isDeleted = false;
  }

  if (options.restaurantId) {
    where.restaurantId = options.restaurantId;
  }

  if (options.search && options.search.trim() !== "") {
    where.OR = [
      { name: { contains: options.search.trim(), mode: "insensitive" } },
      { description: { contains: options.search.trim(), mode: "insensitive" } },
    ];
  }

  if (options.categoryId) {
    where.restaurant = { categoryId: options.categoryId };
  }

  if (options.minPrice !== undefined || options.maxPrice !== undefined) {
    where.price = {};
    if (options.minPrice !== undefined) where.price.gte = options.minPrice;
    if (options.maxPrice !== undefined) where.price.lte = options.maxPrice;
  }

  let orderBy: any = { createdAt: "desc" };
  if (options.sort === "price") {
    orderBy = { price: options.order === "asc" ? "asc" : "desc" };
  } else if (options.sort === "name") {
    orderBy = { name: options.order === "desc" ? "desc" : "asc" };
  }

  const [foods, total] = await Promise.all([
    prisma.food.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        restaurant: {
          select: { id: true, name: true, address: true, categoryId: true },
        },
      },
    }),
    prisma.food.count({ where }),
  ]);

  return {
    data: foods,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getFoodById = async (id: string, includeDeleted = false) => {
  const where: any = { id };
  if (!includeDeleted) where.isDeleted = false;

  const food = await prisma.food.findFirst({
    where,
    include: {
      restaurant: {
        include: { category: true },
      },
    },
  });

  if (!food) {
    throw new AppError("Food item not found", 404);
  }

  return food;
};

export const updateFood = async (id: string, data: UpdateFoodDTO) => {
  const existing = await prisma.food.findFirst({
    where: { id, isDeleted: false },
  });

  if (!existing) {
    throw new AppError("Food item not found", 404);
  }

  return await prisma.food.update({
    where: { id },
    data: {
      ...(data.name && { name: data.name.trim() }),
      ...(data.description !== undefined && { description: data.description?.trim() }),
      ...(data.price !== undefined && { price: parseFloat(String(data.price)) }),
      ...(data.image !== undefined && { image: data.image?.trim() }),
      ...(data.restaurantId && { restaurantId: data.restaurantId }),
    },
    include: {
      restaurant: true,
    },
  });
};

export const deleteFood = async (id: string) => {
  const existing = await prisma.food.findFirst({
    where: { id, isDeleted: false },
  });

  if (!existing) {
    throw new AppError("Food item not found", 404);
  }

  return await prisma.food.update({
    where: { id },
    data: { isDeleted: true },
  });
};
