import { Router } from "express";
import type { Response, NextFunction } from "express";
import * as ownerService from "../services/owner/owner.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import type { AuthenticatedRequest } from "../types/index.js";
import { Role } from "@prisma/client";

const router = Router();

// All owner endpoints require valid JWT authentication and OWNER role
router.use(authenticate);
router.use(authorize(Role.OWNER));

// GET /api/owner/dashboard - Owner Statistics
router.get("/dashboard", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const stats = await ownerService.getOwnerDashboardStats(ownerId);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Owner dashboard statistics retrieved successfully",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
});

// RESTAURANT MANAGEMENT
router.post("/restaurants", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const restaurant = await ownerService.createOwnerRestaurant(ownerId, req.body);
    return sendSuccess({
      res,
      statusCode: 201,
      message: "Restaurant submitted successfully and is pending approval",
      data: restaurant,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/restaurants", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const restaurants = await ownerService.getOwnerRestaurants(ownerId);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Owner restaurants retrieved successfully",
      data: restaurants,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/restaurants/:id", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const { id } = req.params;
    const restaurant = await ownerService.getOwnerRestaurantById(ownerId, id as string);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Restaurant details retrieved successfully",
      data: restaurant,
    });
  } catch (error) {
    next(error);
  }
});

router.patch("/restaurants/:id", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const { id } = req.params;
    const updated = await ownerService.updateOwnerRestaurant(ownerId, id as string, req.body);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Restaurant updated successfully",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
});

router.delete("/restaurants/:id", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const { id } = req.params;
    const deleted = await ownerService.deleteOwnerRestaurant(ownerId, id as string);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Restaurant soft deleted successfully",
      data: deleted,
    });
  } catch (error) {
    next(error);
  }
});

// FOOD MANAGEMENT FOR OWNER RESTAURANTS
router.post(
  "/restaurants/:restaurantId/foods",
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const ownerId = req.user!.userId;
      const { restaurantId } = req.params;
      const food = await ownerService.createOwnerFood(ownerId, restaurantId as string, req.body);
      return sendSuccess({
        res,
        statusCode: 201,
        message: "Food item added to restaurant successfully",
        data: food,
      });
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  "/restaurants/:restaurantId/foods",
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const ownerId = req.user!.userId;
      const { restaurantId } = req.params;
      const foods = await ownerService.getOwnerFoodsByRestaurant(ownerId, restaurantId as string);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Restaurant food menu items retrieved successfully",
        data: foods,
      });
    } catch (error) {
      next(error);
    }
  }
);

router.patch("/foods/:id", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const { id } = req.params;
    const updated = await ownerService.updateOwnerFood(ownerId, id as string, req.body);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Food item updated successfully",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
});

router.delete("/foods/:id", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const { id } = req.params;
    const deleted = await ownerService.deleteOwnerFood(ownerId, id as string);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Food item soft deleted successfully",
      data: deleted,
    });
  } catch (error) {
    next(error);
  }
});

// REVIEWS FOR OWNER RESTAURANTS
router.get("/reviews", async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.userId;
    const reviews = await ownerService.getOwnerReviews(ownerId);
    return sendSuccess({
      res,
      statusCode: 200,
      message: "Owner restaurant reviews retrieved successfully",
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
});

router.get(
  "/restaurants/:restaurantId/reviews",
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const ownerId = req.user!.userId;
      const { restaurantId } = req.params;
      const reviews = await ownerService.getOwnerReviews(ownerId, restaurantId as string);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Restaurant reviews retrieved successfully",
        data: reviews,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
