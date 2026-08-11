import { Router } from "express";
import type { Request, Response } from "express";
import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import ownerRoutes from "./owner.routes.js";
import categoryRoutes from "./category.routes.js";
import restaurantRoutes from "./restaurant.routes.js";
import foodRoutes from "./food.routes.js";
import reviewRoutes from "./review.routes.js";
import favoriteRoutes from "./favorite.routes.js";
import uploadRoutes from "./upload.routes.js";

const router = Router();

// Health check endpoint
router.get("/health", (_req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: "FoodFinder API is running",
  });
});

// Auth endpoints (/api/auth/*)
router.use("/auth", authRoutes);

// User endpoints (/api/users/*)
router.use("/users", userRoutes);

// Owner endpoints (/api/owner/*)
router.use("/owner", ownerRoutes);

// Category endpoints (/api/categories/*)
router.use("/categories", categoryRoutes);

// Restaurant endpoints (/api/restaurants/*)
router.use("/restaurants", restaurantRoutes);

// Food endpoints (/api/foods/*)
router.use("/foods", foodRoutes);

// Review endpoints (/api/reviews/*)
router.use("/reviews", reviewRoutes);

// Favorite endpoints (/api/favorites/*)
router.use("/favorites", favoriteRoutes);

// Upload endpoints (/api/upload)
router.use("/upload", uploadRoutes);

export default router;
