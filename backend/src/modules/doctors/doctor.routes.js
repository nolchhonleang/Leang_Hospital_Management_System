import { Router } from "express";
import { runQuery } from "../../config/db.js";
import { authenticate } from "../../middleware/auth.middleware.js";

export const doctorRouter = Router();

doctorRouter.get("/", authenticate, async (req, res, next) => {
  try {
    const { rows } = await runQuery(
      "SELECT id, full_name, specialization, phone, created_at FROM doctors ORDER BY full_name ASC"
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
});
