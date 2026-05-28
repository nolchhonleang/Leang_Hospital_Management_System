import { Router } from "express";
import { runQuery } from "../../config/db.js";
import { authenticate, authorize } from "../../middleware/auth.middleware.js";
import { roles } from "../../utils/roles.js";
import { getPagination, paginatedResponse } from "../../utils/pagination.js";
import { requireBody } from "../../middleware/validate.middleware.js";

export const patientRouter = Router();

patientRouter.get("/", authenticate, authorize(roles.ADMIN, roles.DOCTOR, roles.NURSE, roles.RECEPTIONIST), async (req, res, next) => {
  try {
    const { page, limit, offset } = getPagination(req.query);
    const search = (req.query.search || "").trim();
    const params = [];
    let where = "";

    if (search) {
      params.push(`%${search}%`);
      where = "WHERE full_name ILIKE $1 OR mrn ILIKE $1 OR phone ILIKE $1";
    }

    const countSql = `SELECT COUNT(*)::int AS total FROM patients ${where}`;
    const listSql = `SELECT id, mrn, full_name, dob, gender, phone, created_at FROM patients ${where} ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;

    const countResult = await runQuery(countSql, params);
    const listResult = await runQuery(listSql, [...params, limit, offset]);

    res.json(paginatedResponse(listResult.rows, countResult.rows[0].total, page, limit));
  } catch (error) {
    next(error);
  }
});

patientRouter.post("/", authenticate, authorize(roles.ADMIN, roles.RECEPTIONIST), requireBody(["mrn", "fullName"]), async (req, res, next) => {
  try {
    const { mrn, fullName, dob, gender, phone } = req.body;
    const { rows } = await runQuery(
      "INSERT INTO patients(mrn, full_name, dob, gender, phone) VALUES($1,$2,$3,$4,$5) RETURNING *",
      [mrn, fullName, dob, gender, phone]
    );
    res.status(201).json({ success: true, data: rows[0] });
  } catch (error) {
    next(error);
  }
});
