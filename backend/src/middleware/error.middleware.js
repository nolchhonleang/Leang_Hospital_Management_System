import { StatusCodes } from "http-status-codes";

export function errorHandler(err, req, res, next) {
  const status = err.status || StatusCodes.INTERNAL_SERVER_ERROR;
  const payload = {
    success: false,
    message: err.message || "Unexpected server error"
  };

  if (process.env.NODE_ENV !== "production" && err.stack) {
    payload.stack = err.stack;
  }

  res.status(status).json(payload);
}
