import { Router } from "express";
import * as userService from "../services/user/user.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { Role } from "@prisma/client";
const router = Router();
// GET /api/users/stats - Get Admin Dashboard Statistics
router.get("/stats", authenticate, authorize(Role.ADMIN), async (_req, res, next) => {
    try {
        const stats = await userService.getAdminStats();
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Admin statistics retrieved successfully",
            data: stats,
        });
    }
    catch (error) {
        next(error);
    }
});
// GET /api/users - List all users (Admin only)
router.get("/", authenticate, authorize(Role.ADMIN), async (req, res, next) => {
    try {
        const includeDeleted = req.query.includeDeleted === "true";
        const users = await userService.getUsers(includeDeleted);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Users retrieved successfully",
            data: users,
        });
    }
    catch (error) {
        next(error);
    }
});
// GET /api/users/:id - Get user by ID (Admin only)
router.get("/:id", authenticate, authorize(Role.ADMIN), async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userService.getUserById(id);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "User details retrieved successfully",
            data: user,
        });
    }
    catch (error) {
        next(error);
    }
});
// PATCH /api/users/:id - Update user (Admin only)
router.patch("/:id", authenticate, authorize(Role.ADMIN), async (req, res, next) => {
    try {
        const { id } = req.params;
        const updated = await userService.updateUser(id, req.body);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "User updated successfully",
            data: updated,
        });
    }
    catch (error) {
        next(error);
    }
});
// DELETE /api/users/:id - Soft delete user (Admin only)
router.delete("/:id", authenticate, authorize(Role.ADMIN), async (req, res, next) => {
    try {
        const { id } = req.params;
        const deleted = await userService.deleteUser(id);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "User deleted successfully",
            data: deleted,
        });
    }
    catch (error) {
        next(error);
    }
});
export default router;
//# sourceMappingURL=user.routes.js.map