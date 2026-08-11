import { Router } from "express";
import * as categoryService from "../services/category/category.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { Role } from "@prisma/client";
const router = Router();
// POST /api/categories - Create category (Admin only)
router.post("/", authenticate, authorize(Role.ADMIN), async (req, res, next) => {
    try {
        const category = await categoryService.createCategory(req.body);
        return sendSuccess({
            res,
            statusCode: 201,
            message: "Category created successfully",
            data: category,
        });
    }
    catch (error) {
        next(error);
    }
});
// GET /api/categories - Get all categories (Public)
router.get("/", async (req, res, next) => {
    try {
        const search = req.query.search;
        const includeDeleted = req.query.includeDeleted === "true";
        const categories = await categoryService.getCategories(search, includeDeleted);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Categories retrieved successfully",
            data: categories,
        });
    }
    catch (error) {
        next(error);
    }
});
// GET /api/categories/:id - Get category by ID (Public)
router.get("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const category = await categoryService.getCategoryById(id);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Category retrieved successfully",
            data: category,
        });
    }
    catch (error) {
        next(error);
    }
});
// PATCH /api/categories/:id - Update category (Admin only)
router.patch("/:id", authenticate, authorize(Role.ADMIN), async (req, res, next) => {
    try {
        const { id } = req.params;
        const category = await categoryService.updateCategory(id, req.body);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Category updated successfully",
            data: category,
        });
    }
    catch (error) {
        next(error);
    }
});
// DELETE /api/categories/:id - Soft delete category (Admin only)
router.delete("/:id", authenticate, authorize(Role.ADMIN), async (req, res, next) => {
    try {
        const { id } = req.params;
        const category = await categoryService.deleteCategory(id);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Category deleted successfully",
            data: category,
        });
    }
    catch (error) {
        next(error);
    }
});
export default router;
//# sourceMappingURL=category.routes.js.map