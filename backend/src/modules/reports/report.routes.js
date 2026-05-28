import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";

export const reportRouter = Router();

reportRouter.get("/medical/:patientId/pdf", authenticate, async (req, res) => {
  const { patientId } = req.params;
  res.json({
    success: true,
    message: "PDF export endpoint scaffolded. Integrate with pdfkit/puppeteer.",
    patientId
  });
});

reportRouter.get("/medical/:patientId/qr", authenticate, async (req, res) => {
  const { patientId } = req.params;
  res.json({
    success: true,
    qrPayload: `PATIENT:${patientId}`,
    message: "QR generation endpoint scaffolded. Integrate with qrcode package."
  });
});
