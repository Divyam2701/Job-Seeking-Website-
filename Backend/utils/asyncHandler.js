// replaces middlewares/catchAsyncError.js
// errors are answered right here so we don't depend on the order of
// app.use(errorMiddleware) in app.js anymore
export const asyncHandler = (fn) => async (req, res, next) => {
  try {
    await fn(req, res, next);
  } catch (err) {
    console.error(`[${req.method} ${req.originalUrl}]`, err);
    const status = err.statusCode || 500;
    res.status(status).json({
      success: false,
      message: err.message,
      error: err,
      stack: err.stack,
    });
  }
};

export default asyncHandler;
