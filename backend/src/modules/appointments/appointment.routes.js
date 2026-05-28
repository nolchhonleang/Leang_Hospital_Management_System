import { Router } from "express";
import { runQuery } from "../../config/db.js";
import { authenticate, authorize } from "../../middleware/auth.middleware.js";
import { roles } from "../../utils/roles.js";
import { getPagination, paginatedResponse } from "../../utils/pagination.js";
import { getIo } from "../../realtime/socket.js";
import { requireBody } from "../../middleware/validate.middleware.js";

export const appointmentRouter = Router();

appointmentRouter.get("/", authenticate, async (req, res, next) => {
  try {
    const { page, limit, offset } = getPagination(req.query);
    const status = req.query.status;

    const params = [];
    let where = "";
    if (status) {
      params.push(status);
      where = "WHERE a.status = $1";
    }

    const countSql = `SELECT COUNT(*)::int AS total FROM appointments a ${where}`;
    const listSql = `
      SELECT a.id, a.status, a.scheduled_at, a.reason,
             p.full_name AS patient_name, p.mrn,
             d.full_name AS doctor_name, d.specialization
      FROM appointments a
      JOIN patients p ON p.id = a.patient_id
      JOIN doctors d ON d.id = a.doctor_id
      ${where}
      ORDER BY a.scheduled_at DESC
      LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;

    const countResult = await runQuery(countSql, params);
    const listResult = await runQuery(listSql, [...params, limit, offset]);

    res.json(paginatedResponse(listResult.rows, countResult.rows[0].total, page, limit));
  } catch (error) {
    next(error);
  }
});

appointmentRouter.post("/", authenticate, authorize(roles.ADMIN, roles.DOCTOR, roles.RECEPTIONIST), requireBody(["patientId", "doctorId", "scheduledAt"]), async (req, res, next) => {
  try {
    const { patientId, doctorId, scheduledAt, reason } = req.body;
    const { rows } = await runQuery(
      "INSERT INTO appointments(patient_id, doctor_id, scheduled_at, reason, status) VALUES($1,$2,$3,$4,'scheduled') RETURNING *",
      [patientId, doctorId, scheduledAt, reason]
    );

    getIo()?.emit("notification:new", {
      title: "New Appointment",
      message: `Appointment scheduled for ${scheduledAt}`
    });

    res.status(201).json({ success: true, data: rows[0] });
  } catch (error) {
    next(error);
  }
});
