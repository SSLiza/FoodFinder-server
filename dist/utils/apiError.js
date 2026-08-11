export class AppError extends Error {
    statusCode;
    errorDetails;
    constructor(message, statusCode = 400, errorDetails = {}) {
        super(message);
        this.statusCode = statusCode;
        this.errorDetails = errorDetails;
        Object.setPrototypeOf(this, new.target.prototype);
        Error.captureStackTrace(this, this.constructor);
    }
}
//# sourceMappingURL=apiError.js.map