export class AppError extends Error {
  public statusCode: number;
  public errorDetails: any;

  constructor(message: string, statusCode: number = 400, errorDetails: any = {}) {
    super(message);
    this.statusCode = statusCode;
    this.errorDetails = errorDetails;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}
