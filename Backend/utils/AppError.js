export default class AppError extends Error {
  constructor(message, statusCode = 500, details = {}) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
  }
}

export const badRequest = (msg, details) => new AppError(msg, 400, details);
export const forbidden = (msg, details) => new AppError(msg, 403, details);
export const notFound = (msg, details) => new AppError(msg, 404, details);
