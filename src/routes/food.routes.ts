import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import * as foodService from "../services/food/food.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import type { AuthenticatedRequest } from "../types/index.js";
import { Role } from "@prisma/client";

const router = Router();

// POST /api/foods - Create food item (Admin only)
router.post(
  "/",
  authenticate,
  authorize(Role.ADMIN),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const food = await foodService.createFood(req.body);
      return sendSuccess({
        res,
        statusCode: 201,
        message: "Food item created successfully",
        data: food,
      });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/foods - Search & list food items (Public)
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search, restaurantId, categoryId, minPrice, maxPrice, page, limit, sort, order } = req.query;
    const result = await foodService.getFoods({
      search: search as string,
      restaurantId: restaurantId as string,
      categoryId: categoryId as string,
      minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
      page: page ? parseInt(page as string, 10) : undefined,
      limit: limit ? parseInt(limit as string, 10) : undefined,
      sort: sort as string,
      order: order as "asc" | "desc",
    });
    return res.status(200).json({
      success: true,
      message: "Food items retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/foods/:id - Get single food item
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const food = await foodService.getFoodById(id as string);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Food item retrieved successfully",
      data: food,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/foods/:id - Update food item (Admin only)
router.patch(
  "/:id",
  authenticate,
  authorize(Role.ADMIN),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const updated = await foodService.updateFood(id as string, req.body);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Food item updated successfully",
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/foods/:id - Soft delete food item (Admin only)
router.delete(
  "/:id",
  authenticate,
  authorize(Role.ADMIN),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const deleted = await foodService.deleteFood(id as string);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Food item deleted successfully",
        data: deleted,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
