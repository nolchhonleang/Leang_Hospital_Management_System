import { Router } from "express";
import { runQuery } from "../../config/db.js";
import { authenticate } from "../../middleware/auth.middleware.js";

export const analyticsRouter = Router();

analyticsRouter.get("/dashboard", authenticate, async (req, res, next) => {
  try {
    const [patients, appointments, payments, doctors, beds] = await Promise.all([
      runQuery("SELECT COUNT(*)::int AS count FROM patients"),
      runQuery("SELECT COUNT(*)::int AS count FROM appointments WHERE status = 'scheduled'"),
      runQuery("SELECT COALESCE(SUM(amount),0)::numeric AS total FROM payments WHERE status = 'paid'"),
      runQuery("SELECT COUNT(*)::int AS count FROM doctors"),
      runQuery("SELECT COUNT(*)::int AS count FROM beds WHERE status = 'occupied'")
    ]);

    const monthlyRevenue = await runQuery(`
      SELECT TO_CHAR(issued_at, 'Mon') AS month, COALESCE(SUM(amount),0)::numeric AS revenue
      FROM payments
      WHERE status = 'paid' AND issued_at >= NOW() - INTERVAL '6 months'
      GROUP BY TO_CHAR(issued_at, 'Mon'), DATE_TRUNC('month', issued_at)
      ORDER BY DATE_TRUNC('month', issued_at)
    `);

    const appointmentTrend = await runQuery(`
      SELECT TO_CHAR(scheduled_at, 'Mon') AS month, COUNT(*)::int AS total
      FROM appointments
      WHERE scheduled_at >= NOW() - INTERVAL '6 months'
      GROUP BY TO_CHAR(scheduled_at, 'Mon'), DATE_TRUNC('month', scheduled_at)
      ORDER BY DATE_TRUNC('month', scheduled_at)
    `);

    const recentActivity = await runQuery(`
      SELECT 'appointment' AS type, scheduled_at AS at, reason AS detail
      FROM appointments
      ORDER BY scheduled_at DESC
      LIMIT 5
    `);

    res.json({
      success: true,
      data: {
        totalPatients: patients.rows[0].count,
        upcomingAppointments: appointments.rows[0].count,
        revenue: payments.rows[0].total,
        totalDoctors: doctors.rows[0].count,
        occupiedBeds: beds.rows[0].count,
        monthlyRevenue: monthlyRevenue.rows,
        appointmentTrend: appointmentTrend.rows,
        recentActivity: recentActivity.rows
      }
    });
  } catch (error) {
    next(error);
  }
});
