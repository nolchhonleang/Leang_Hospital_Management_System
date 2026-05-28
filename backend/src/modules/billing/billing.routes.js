import { Router } from "express";
import { runQuery } from "../../config/db.js";
import { authenticate, authorize } from "../../middleware/auth.middleware.js";
import { roles } from "../../utils/roles.js";
import { getPagination, paginatedResponse } from "../../utils/pagination.js";
import { requireBody } from "../../middleware/validate.middleware.js";

export const billingRouter = Router();

billingRouter.get("/", authenticate, authorize(roles.ADMIN, roles.RECEPTIONIST), async (req, res, next) => {
  try {
    const { page, limit, offset } = getPagination(req.query);
    const countResult = await runQuery("SELECT COUNT(*)::int AS total FROM payments");
    const listResult = await runQuery(
      `SELECT pay.id, pay.amount, pay.status, pay.issued_at,
              p.full_name AS patient_name, p.mrn
       FROM payments pay
       LEFT JOIN patients p ON p.id = pay.patient_id
       ORDER BY pay.issued_at DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    res.json(paginatedResponse(listResult.rows, countResult.rows[0].total, page, limit));
  } catch (error) {
    next(error);
  }
});

billingRouter.post("/", authenticate, authorize(roles.ADMIN, roles.RECEPTIONIST), requireBody(["patientId", "amount"]), async (req, res, next) => {
  try {
    const { patientId, amount, status = "pending" } = req.body;
    const { rows } = await runQuery(
      "INSERT INTO payments(patient_id, amount, status) VALUES($1,$2,$3) RETURNING *",
      [patientId, amount, status]
    );
    res.status(201).json({ success: true, data: rows[0] });
  } catch (error) {
    next(error);
  }
});
