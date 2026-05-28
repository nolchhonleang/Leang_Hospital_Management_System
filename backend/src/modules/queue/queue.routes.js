import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import { getIo } from "../../realtime/socket.js";

export const queueRouter = Router();

queueRouter.post("/update", authenticate, (req, res) => {
  const { department, queueNumber, patientName } = req.body;
  getIo()?.to(`queue:${department}`).emit("queue:update", { queueNumber, patientName, updatedAt: new Date().toISOString() });
  res.json({ success: true, message: "Queue updated" });
});
