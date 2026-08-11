import { Router } from "express";
import type { Response, NextFunction } from "express";
import multer from "multer";
import { uploadToCloudinary } from "../utils/cloudinary.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { AppError } from "../utils/apiError.js";
import { authenticate } from "../middleware/auth.middleware.js";
import type { AuthenticatedRequest } from "../types/index.js";

const router = Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
});

// POST /api/upload - Single image upload to Cloudinary (Authenticated users)
router.post(
  "/",
  authenticate,
  upload.single("image"),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.file) {
        throw new AppError("No image file provided", 400);
      }

      const result = await uploadToCloudinary(
        req.file.buffer,
        req.file.mimetype,
        "foodfinder"
      );

      return sendSuccess({
        res,
        statusCode: 200,
        message: "Image uploaded successfully to Cloudinary",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
