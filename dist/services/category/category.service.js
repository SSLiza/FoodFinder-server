import prisma from "../../lib/prisma.js";
import { AppError } from "../../utils/apiError.js";
export const createCategory = async (data) => {
    const { name, description, image } = data;
    if (!name || name.trim() === "") {
        throw new AppError("Category name is required", 400);
    }
    const existing = await prisma.category.findFirst({
        where: { name: name.trim(), isDeleted: false },
    });
    if (existing) {
        throw new AppError("Category with this name already exists", 400);
    }
    return await prisma.category.create({
        data: {
            name: name.trim(),
            description: description?.trim(),
            image: image?.trim(),
        },
    });
};
export const getCategories = async (search, includeDeleted = false) => {
    const where = {};
    if (!includeDeleted) {
        where.isDeleted = false;
    }
    if (search && search.trim() !== "") {
        where.name = {
            contains: search.trim(),
            mode: "insensitive",
        };
    }
    return await prisma.category.findMany({
        where,
        orderBy: { name: "asc" },
        include: {
            _count: {
                select: {
                    restaurants: {
                        where: { isDeleted: false, status: "APPROVED" },
                    },
                },
            },
        },
    });
};
export const getCategoryById = async (id, includeDeleted = false) => {
    const where = { id };
    if (!includeDeleted) {
        where.isDeleted = false;
    }
    const category = await prisma.category.findFirst({
        where,
        include: {
            _count: {
                select: {
                    restaurants: {
                        where: { isDeleted: false, status: "APPROVED" },
                    },
                },
            },
        },
    });
    if (!category) {
        throw new AppError("Category not found", 404);
    }
    return category;
};
export const updateCategory = async (id, data) => {
    const existing = await prisma.category.findFirst({
        where: { id, isDeleted: false },
    });
    if (!existing) {
        throw new AppError("Category not found", 404);
    }
    if (data.name && data.name.trim() !== existing.name) {
        const duplicate = await prisma.category.findFirst({
            where: {
                name: data.name.trim(),
                isDeleted: false,
                NOT: { id },
            },
        });
        if (duplicate) {
            throw new AppError("Category with this name already exists", 400);
        }
    }
    return await prisma.category.update({
        where: { id },
        data: {
            ...(data.name && { name: data.name.trim() }),
            ...(data.description !== undefined && { description: data.description?.trim() }),
            ...(data.image !== undefined && { image: data.image?.trim() }),
        },
    });
};
export const deleteCategory = async (id) => {
    const existing = await prisma.category.findFirst({
        where: { id, isDeleted: false },
    });
    if (!existing) {
        throw new AppError("Category not found", 404);
    }
    return await prisma.category.update({
        where: { id },
        data: { isDeleted: true },
    });
};
//# sourceMappingURL=category.service.js.map