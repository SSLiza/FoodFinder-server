import prisma from "../../lib/prisma.js";
import { AppError } from "../../utils/apiError.js";
import { RestaurantStatus } from "@prisma/client";

export interface CreateRestaurantDTO {
  name: string;
  description?: string;
  address: string;
  phone?: string;
  image?: string;
  priceRange?: string;
  categoryId: string;
  status?: RestaurantStatus;
}

export interface UpdateRestaurantDTO {
  name?: string;
  description?: string;
  address?: string;
  phone?: string;
  image?: string;
  priceRange?: string;
  categoryId?: string;
  status?: RestaurantStatus;
}

export interface GetRestaurantsQuery {
  search?: string;
  category?: string;
  location?: string;
  priceRange?: string;
  minRating?: string | number;
  status?: string;
  includeDeleted?: boolean;
  page?: string | number;
  limit?: string | number;
  sort?: string;
  order?: "asc" | "desc";
  isAdmin?: boolean;
}

export const createRestaurant = async (data: CreateRestaurantDTO, ownerId?: string) => {
  const { name, description, address, phone, image, priceRange, categoryId, status } = data;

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
      priceRange: priceRange?.trim() || "$$",
      status: status || RestaurantStatus.PENDING,
      categoryId,
      ownerId: ownerId || null,
    },
    include: {
      category: true,
    },
  });
};

export const getRestaurants = async (options: GetRestaurantsQuery) => {
  const page = Math.max(1, parseInt(String(options.page || 1), 10));
  const limit = Math.max(1, Math.min(100, parseInt(String(options.limit || 12), 10)));
  const skip = (page - 1) * limit;

  const where: any = {};

  // Soft delete filter
  if (!options.includeDeleted || !options.isAdmin) {
    where.isDeleted = false;
  }

  // Approval status filter
  if (!options.isAdmin) {
    where.status = RestaurantStatus.APPROVED;
  } else if (options.status && options.status !== "ALL") {
    if (Object.values(RestaurantStatus).includes(options.status as RestaurantStatus)) {
      where.status = options.status as RestaurantStatus;
    }
  }

  // Search by name or description
  if (options.search && options.search.trim() !== "") {
    const searchStr = options.search.trim();
    where.OR = [
      { name: { contains: searchStr, mode: "insensitive" } },
      { description: { contains: searchStr, mode: "insensitive" } },
    ];
  }

  // Filter by location / address
  if (options.location && options.location.trim() !== "") {
    where.address = { contains: options.location.trim(), mode: "insensitive" };
  }

  // Filter by price range
  if (options.priceRange && options.priceRange.trim() !== "") {
    where.priceRange = options.priceRange.trim();
  }

  // Filter by minimum rating
  if (options.minRating !== undefined && options.minRating !== "") {
    const minRatingVal = parseFloat(String(options.minRating));
    if (!isNaN(minRatingVal)) {
      where.rating = { gte: minRatingVal };
    }
  }

  // Filter by category (ID or Category Name)
  if (options.category && options.category.trim() !== "") {
    const catStr = options.category.trim();
    where.OR = [
      ...(where.OR || []),
      { categoryId: catStr },
      { category: { name: { contains: catStr, mode: "insensitive" } } },
    ];
  }

  // Sorting
  let orderBy: any = { createdAt: "desc" };
  const sortField = options.sort || "createdAt";
  const sortOrder = options.order === "asc" ? "asc" : "desc";

  if (sortField === "rating") {
    orderBy = { rating: sortOrder };
  } else if (sortField === "name") {
    orderBy = { name: sortOrder };
  } else if (sortField === "totalReviews") {
    orderBy = { totalReviews: sortOrder };
  } else if (sortField === "createdAt") {
    orderBy = { createdAt: sortOrder };
  }

  const [restaurants, total] = await Promise.all([
    prisma.restaurant.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        category: true,
        _count: {
          select: {
            foods: { where: { isDeleted: false } },
            reviews: { where: { isDeleted: false, status: "APPROVED" } },
          },
        },
      },
    }),
    prisma.restaurant.count({ where }),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    data: restaurants,
    meta: {
      page,
      limit,
      total,
      totalPages,
    },
  };
};

export const getRestaurantById = async (id: string, isAdmin = false) => {
  const where: any = { id };
  if (!isAdmin) {
    where.isDeleted = false;
  }

  const restaurant = await prisma.restaurant.findFirst({
    where,
    include: {
      category: true,
      owner: {
        select: { id: true, name: true, email: true, role: true },
      },
      foods: {
        where: { isDeleted: false },
        orderBy: { createdAt: "desc" },
      },
      reviews: {
        where: { isDeleted: false, status: "APPROVED" },
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: { id: true, name: true },
          },
        },
      },
      _count: {
        select: {
          favorites: { where: { isDeleted: false } },
        },
      },
    },
  });

  if (!restaurant) {
    throw new AppError("Restaurant not found", 404);
  }

  return restaurant;
};

export const updateRestaurant = async (id: string, data: UpdateRestaurantDTO) => {
  const existing = await prisma.restaurant.findFirst({
    where: { id, isDeleted: false },
  });

  if (!existing) {
    throw new AppError("Restaurant not found", 404);
  }

  if (data.categoryId) {
    const categoryExists = await prisma.category.findFirst({
      where: { id: data.categoryId, isDeleted: false },
    });
    if (!categoryExists) {
      throw new AppError("Category not found", 404);
    }
  }

  return await prisma.restaurant.update({
    where: { id },
    data: {
      ...(data.name && { name: data.name.trim() }),
      ...(data.description !== undefined && { description: data.description?.trim() }),
      ...(data.address && { address: data.address.trim() }),
      ...(data.phone !== undefined && { phone: data.phone?.trim() }),
      ...(data.image !== undefined && { image: data.image?.trim() }),
      ...(data.priceRange !== undefined && { priceRange: data.priceRange?.trim() }),
      ...(data.categoryId && { categoryId: data.categoryId }),
      ...(data.status && { status: data.status }),
    },
    include: {
      category: true,
    },
  });
};

export const deleteRestaurant = async (id: string) => {
  const existing = await prisma.restaurant.findFirst({
    where: { id, isDeleted: false },
  });

  if (!existing) {
    throw new AppError("Restaurant not found", 404);
  }

  return await prisma.restaurant.update({
    where: { id },
    data: { isDeleted: true },
  });
};

export const approveOrRejectRestaurant = async (id: string, status: RestaurantStatus) => {
  const existing = await prisma.restaurant.findFirst({
    where: { id, isDeleted: false },
  });

  if (!existing) {
    throw new AppError("Restaurant not found", 404);
  }

  return await prisma.restaurant.update({
    where: { id },
    data: { status },
    include: { category: true },
  });
};
