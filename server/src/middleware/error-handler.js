import { HttpError } from "../utils/http-error.js";
import { logger } from "../utils/logger.js";

export const notFoundHandler = (req, _res, next) => {
  next(new HttpError(404, `Route ${req.method} ${req.originalUrl} not found`));
};

export const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || error.status || 500;
  const exposeMessage = error.expose === true || statusCode < 500;

  if (statusCode >= 500) {
    logger.error("Request failed", {
      message: error.message,
      name: error.name,
      statusCode,
    });
  }

  res.status(statusCode).json({
    error: exposeMessage ? error.message : "Internal server error",
  });
};
