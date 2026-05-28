import { Router } from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { config } from "../../config/env.js";
import { authenticate } from "../../middleware/auth.middleware.js";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const upload = multer({ storage: multer.memoryStorage() });

export const fileRouter = Router();

fileRouter.post("/upload", authenticate, upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "File required" });
  }

  if (config.nodeEnv === "development" && process.env.CLOUDINARY_CLOUD_NAME === "demo") {
    return res.json({ success: true, url: "https://example.com/demo-upload", mode: "simulation" });
  }

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: "leang-hms" }, (error, output) => {
      if (error) reject(error);
      else resolve(output);
    });
    stream.end(req.file.buffer);
  });

  return res.json({ success: true, url: result.secure_url });
});
