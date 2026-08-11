import { Router } from "express";
import type { Response, NextFunction } from "express";
import * as favoriteService from "../services/favorite/favorite.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { authenticate } from "../middleware/auth.middleware.js";
import type { AuthenticatedRequest } from "../types/index.js";

const router = Router();

// POST /api/favorites - Toggle favorite (restaurantId or foodId)
router.post(
  "/",
  authenticate,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;
      const result = await favoriteService.toggleFavorite(userId, req.body);
      return sendSuccess({
        res,
        statusCode: 200,
        message: result.message,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/favorites - Get user favorites
router.get(
  "/",
  authenticate,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;
      const result = await favoriteService.getUserFavorites(userId);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "User favorites retrieved successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/favorites/:id - Delete favorite by ID
router.delete(
  "/:id",
  authenticate,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const userId = req.user!.userId;
      const deleted = await favoriteService.deleteFavoriteById(id as string, userId);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Favorite removed successfully",
        data: deleted,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
