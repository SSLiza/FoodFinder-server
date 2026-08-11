import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth/auth.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { authenticate } from "../middleware/auth.middleware.js";
import type { AuthenticatedRequest } from "../types/index.js";

const router = Router();

// POST /api/auth/register
router.post(
  "/register",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await authService.registerUser(req.body);
      return sendSuccess({
        res,
        statusCode: 201,
        message: "User registered successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/auth/login
router.post(
  "/login",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await authService.loginUser(req.body);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Login successful",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/auth/me
router.get(
  "/me",
  authenticate,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.userId;
      const user = await authService.getCurrentUser(userId);
      return sendSuccess({
        res,
        statusCode: 200,
        message: "Current user profile retrieved successfully",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
