import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

export function signJwt(payload) {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
}

export function verifyJwt(token) {
  return jwt.verify(token, config.jwtSecret);
}
