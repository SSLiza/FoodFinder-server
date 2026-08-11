import { verifyToken } from "../utils/jwt.js";
import { sendError } from "../utils/apiResponse.js";
import { Role } from "@prisma/client";
export const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return sendError({
                res,
                statusCode: 401,
                message: "Authentication required. Please provide a valid token.",
            });
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            return sendError({
                res,
                statusCode: 401,
                message: "Authentication token missing.",
            });
        }
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    }
    catch (error) {
        return sendError({
            res,
            statusCode: 401,
            message: "Invalid or expired token.",
            error: error.message,
        });
    }
};
export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return sendError({
                res,
                statusCode: 401,
                message: "User not authenticated.",
            });
        }
        if (!roles.includes(req.user.role)) {
            return sendError({
                res,
                statusCode: 403,
                message: "Forbidden. You do not have permission to perform this action.",
            });
        }
        next();
    };
};
//# sourceMappingURL=auth.middleware.js.map