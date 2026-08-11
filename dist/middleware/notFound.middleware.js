import { AppError } from "../utils/apiError.js";
export const notFoundHandler = (req, _res, next) => {
    const error = new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404);
    next(error);
};
//# sourceMappingURL=notFound.middleware.js.map