import { Router } from "express";
import { runQuery } from "../../config/db.js";
import { authenticate } from "../../middleware/auth.middleware.js";

export const notificationRouter = Router();

notificationRouter.get("/", authenticate, async (req, res, next) => {
  try {
    const { rows } = await runQuery("SELECT id, title, message, is_read, created_at FROM notifications WHERE user_id = $1 ORDER BY created_at DESC", [req.user.id]);
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
});
