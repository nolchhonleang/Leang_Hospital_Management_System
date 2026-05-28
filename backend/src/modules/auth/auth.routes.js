import { Router } from "express";
import bcrypt from "bcrypt";
import { runQuery } from "../../config/db.js";
import { signJwt } from "../../utils/jwt.js";
import { authenticate } from "../../middleware/auth.middleware.js";

export const authRouter = Router();

authRouter.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { rows } = await runQuery(
      "SELECT id, email, password_hash, role, full_name FROM users WHERE email = $1",
      [email]
    );
    const user = rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = signJwt({ id: user.id, role: user.role, email: user.email });
    return res.json({
      success: true,
      token,
      user: { id: user.id, email: user.email, role: user.role, fullName: user.full_name }
    });
  } catch (error) {
    return next(error);
  }
});

authRouter.get("/me", authenticate, async (req, res, next) => {
  try {
    const { rows } = await runQuery(
      "SELECT id, email, role, full_name FROM users WHERE id = $1",
      [req.user.id]
    );
    const user = rows[0];
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      success: true,
      user: { id: user.id, email: user.email, role: user.role, fullName: user.full_name }
    });
  } catch (error) {
    next(error);
  }
});
