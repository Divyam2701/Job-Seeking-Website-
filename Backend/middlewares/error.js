import AppError from "../utils/AppError.js";

// kept so old imports of ErrorHandler don't break
export default AppError;

const normalize = (err) => {
  if (err instanceof AppError) return err;
  switch (err.name) {
    case "CastError":
      return new AppError(`Resource not found. Invalid ${err.path}`, 400);
    case "ValidationError":
      return new AppError(
        Object.values(err.errors).map((e) => e.message).join(", "),
        400
      );
    case "JsonWebTokenError":
    case "TokenExpiredError":
      return new AppError("Session invalid, please login again", 401);
    default:
      if (err.code === 11000) {
        return new AppError(
          `Duplicate ${Object.keys(err.keyValue)} Entered`,
          409
        );
      }
      return new AppError(err.message || "Internal Server Error", 500, {
        original: err,
      });
  }
};

export const errorMiddleware = (err, req, res) => {
  const e = normalize(err);
  res.status(e.statusCode).json({
    success: false,
    message: e.message,
    details: e.details,
    stack: e.stack,
  });
};
