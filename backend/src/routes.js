import { Router } from "express";
import { authRouter } from "./modules/auth/auth.routes.js";
import { patientRouter } from "./modules/patients/patient.routes.js";
import { medicalRecordRouter } from "./modules/patients/medical-record.routes.js";
import { doctorRouter } from "./modules/doctors/doctor.routes.js";
import { appointmentRouter } from "./modules/appointments/appointment.routes.js";
import { billingRouter } from "./modules/billing/billing.routes.js";
import { analyticsRouter } from "./modules/analytics/analytics.routes.js";
import { queueRouter } from "./modules/queue/queue.routes.js";
import { fileRouter } from "./modules/files/file.routes.js";
import { notificationRouter } from "./modules/notifications/notification.routes.js";
import { reportRouter } from "./modules/reports/report.routes.js";

export const apiRouter = Router();

apiRouter.get("/health", (req, res) => {
  res.json({ success: true, service: "Leang HMS API", uptime: process.uptime() });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/patients", patientRouter);
apiRouter.use("/medical-records", medicalRecordRouter);
apiRouter.use("/doctors", doctorRouter);
apiRouter.use("/appointments", appointmentRouter);
apiRouter.use("/billing", billingRouter);
apiRouter.use("/analytics", analyticsRouter);
apiRouter.use("/queue", queueRouter);
apiRouter.use("/files", fileRouter);
apiRouter.use("/notifications", notificationRouter);
apiRouter.use("/reports", reportRouter);
