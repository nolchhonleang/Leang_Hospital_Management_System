import { Pool } from "pg";
import { config } from "../config/env.js";

export const pool = new Pool({ connectionString: config.databaseUrl });

export async function runQuery(text, params = []) {
  return pool.query(text, params);
}
