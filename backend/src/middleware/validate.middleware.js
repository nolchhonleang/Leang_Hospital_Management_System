import { StatusCodes } from "http-status-codes";

export function requireBody(fields = []) {
  return (req, res, next) => {
    const missing = fields.filter((f) => {
      const val = req.body[f];
      return val === undefined || val === null || (typeof val === "string" && !val.trim());
    });
    if (missing.length) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: `Missing required fields: ${missing.join(", ")}`
      });
    }
    return next();
  };
}
