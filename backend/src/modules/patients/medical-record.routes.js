import { Router } from "express";
import { runQuery } from "../../config/db.js";
import { authenticate, authorize } from "../../middleware/auth.middleware.js";
import { roles } from "../../utils/roles.js";
import { getPagination, paginatedResponse } from "../../utils/pagination.js";

export const medicalRecordRouter = Router();

medicalRecordRouter.get("/", authenticate, authorize(roles.ADMIN, roles.DOCTOR, roles.NURSE), async (req, res, next) => {
  try {
    const { page, limit, offset } = getPagination(req.query);
    const countResult = await runQuery("SELECT COUNT(*)::int AS total FROM medical_records");
    const listResult = await runQuery(
      `SELECT mr.id, mr.diagnosis, mr.treatment_plan, mr.created_at,
              p.full_name AS patient_name, p.mrn
       FROM medical_records mr
       JOIN patients p ON p.id = mr.patient_id
       ORDER BY mr.created_at DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    res.json(paginatedResponse(listResult.rows, countResult.rows[0].total, page, limit));
  } catch (error) {
    next(error);
  }
});

medicalRecordRouter.post("/", authenticate, authorize(roles.ADMIN, roles.DOCTOR), async (req, res, next) => {
  try {
    const { patientId, diagnosis, treatmentPlan } = req.body;
    const { rows } = await runQuery(
      "INSERT INTO medical_records(patient_id, diagnosis, treatment_plan) VALUES($1,$2,$3) RETURNING *",
      [patientId, diagnosis, treatmentPlan]
    );
    res.status(201).json({ success: true, data: rows[0] });
  } catch (error) {
    next(error);
  }
});
