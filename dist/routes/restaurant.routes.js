import { Router } from "express";
import * as restaurantService from "../services/restaurant/restaurant.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { Role } from "@prisma/client";
const router = Router();
// POST /api/restaurants - Create restaurant (Authenticated user/owner/admin)
router.post("/", authenticate, async (req, res, next) => {
    try {
        const ownerId = req.user.userId;
        const isAdmin = req.user.role === Role.ADMIN;
        // Admins auto-approve created restaurants unless specified
        const status = isAdmin ? req.body.status || "APPROVED" : "PENDING";
        const restaurant = await restaurantService.createRestaurant({ ...req.body, status }, ownerId);
        return sendSuccess({
            res,
            statusCode: 201,
            message: "Restaurant created successfully",
            data: restaurant,
        });
    }
    catch (error) {
        next(error);
    }
});
// GET /api/restaurants - Search, filter, sort & paginate restaurants
router.get("/", async (req, res, next) => {
    try {
        const { search, category, location, priceRange, minRating, status, includeDeleted, page, limit, sort, order, } = req.query;
        const authHeader = req.headers.authorization;
        let isAdmin = false;
        if (authHeader && authHeader.startsWith("Bearer ")) {
            try {
                const { verifyToken } = await import("../utils/jwt.js");
                const decoded = verifyToken(authHeader.split(" ")[1] || "");
                if (decoded.role === Role.ADMIN) {
                    isAdmin = true;
                }
            }
            catch (err) {
                // Ignore token errors for public list
            }
        }
        const result = await restaurantService.getRestaurants({
            search: search,
            category: category,
            location: location,
            priceRange: priceRange,
            minRating: minRating,
            status: status,
            includeDeleted: includeDeleted === "true",
            page: page,
            limit: limit,
            sort: sort,
            order: order,
            isAdmin,
        });
        return res.status(200).json({
            success: true,
            message: "Restaurants retrieved successfully",
            data: result.data,
            meta: result.meta,
        });
    }
    catch (error) {
        next(error);
    }
});
// GET /api/restaurants/:id - Get restaurant details
router.get("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const authHeader = req.headers.authorization;
        let isAdmin = false;
        if (authHeader && authHeader.startsWith("Bearer ")) {
            try {
                const { verifyToken } = await import("../utils/jwt.js");
                const decoded = verifyToken(authHeader.split(" ")[1] || "");
                if (decoded.role === Role.ADMIN) {
                    isAdmin = true;
                }
            }
            catch (err) {
                // Ignore
            }
        }
        const restaurant = await restaurantService.getRestaurantById(id, isAdmin);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Restaurant retrieved successfully",
            data: restaurant,
        });
    }
    catch (error) {
        next(error);
    }
});
// PATCH /api/restaurants/:id - Update restaurant
router.patch("/:id", authenticate, async (req, res, next) => {
    try {
        const { id } = req.params;
        const isAdmin = req.user.role === Role.ADMIN;
        // Non-admin user check owner permission
        if (!isAdmin) {
            const existing = await restaurantService.getRestaurantById(id);
            if (existing.ownerId !== req.user.userId) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden. You are not the owner of this restaurant.",
                });
            }
            // Non-admins cannot update status
            delete req.body.status;
        }
        const updated = await restaurantService.updateRestaurant(id, req.body);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Restaurant updated successfully",
            data: updated,
        });
    }
    catch (error) {
        next(error);
    }
});
// DELETE /api/restaurants/:id - Soft delete restaurant (Admin only)
router.delete("/:id", authenticate, authorize(Role.ADMIN), async (req, res, next) => {
    try {
        const { id } = req.params;
        const deleted = await restaurantService.deleteRestaurant(id);
        return sendSuccess({
            res,
            statusCode: 200,
            message: "Restaurant deleted successfully",
            data: deleted,
        });
    }
    catch (error) {
        next(error);
    }
});
export default router;
//# sourceMappingURL=restaurant.routes.js.map