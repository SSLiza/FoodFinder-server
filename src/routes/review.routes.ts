import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import * as reviewService from "../services/review/review.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { authenticate } from "../middleware/auth.middleware.js";
import type { AuthenticatedRequest } from "../types/index.js";
import { Role } from "@prisma/client";

const router = Router();

// POST /api/reviews - Add review (Authenticated users)
router.post(
  "/",
  authenticate,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;
      const review = await reviewService.createReview(userId, req.body);
      return sendSuccess({
        res,
        statusCode: 201,
        message: "Review submitted successfully",
        data: review,
      });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/reviews - List reviews (Public)
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { restaurantId, userId, status, page, limit } = req.query;
    const result = await reviewService.getReviews({
      restaurantId: restaurantId as string,
      userId: userId as string,
      status: status as string,
      page: page ? parseInt(page as string, 10) : undefined,
      limit: limit ? parseInt(limit as string, 10) : undefined,
    });
    return res.status(200).json({
      success: true,
      message: "Reviews retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/reviews/:id - Edit own review (or Admin moderation)
router.patch(
  "/:id",
  authenticate,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const userId = req.user!.userId;
      const isAdmin = req.user!.role === Role.ADMIN;
      const updated = await reviewService.updateReview(id as string, userId, isAdmin, req.body);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Review updated successfully",
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/reviews/:id - Delete own review (or Admin moderation)
router.delete(
  "/:id",
  authenticate,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const userId = req.user!.userId;
      const isAdmin = req.user!.role === Role.ADMIN;
      const deleted = await reviewService.deleteReview(id as string, userId, isAdmin);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Review deleted successfully",
        data: deleted,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
