import express from "express";
import http from "http";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import xss from "xss-clean";
import csurf from "csurf";

import { config } from "./config/env.js";
import { apiLimiter } from "./middleware/rate-limit.middleware.js";
import { loggerMiddleware } from "./middleware/logger.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { apiRouter } from "./routes.js";
import { initSocket } from "./realtime/socket.js";
import { runMigrations } from "./db/migrate.js";

const app = express();
const server = http.createServer(app);

app.use(cors({ origin: config.frontendOrigin, credentials: true }));
app.use(helmet());
app.use(cookieParser());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(xss());
app.use(apiLimiter);
app.use(loggerMiddleware);

if (config.csrfEnabled) {
  app.use(csurf({ cookie: true }));
}

app.use("/api/v1", apiRouter);
app.use(errorHandler);

initSocket(server, config.frontendOrigin);

async function startServer() {
  try {
    await runMigrations();
  } catch (error) {
    console.error("Migration failed:", error.message);
  }

  server.listen(config.port, () => {
    console.log(`Leang HMS backend running on port ${config.port}`);
  });
}

startServer();
