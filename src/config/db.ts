import pg from "pg";
import { env } from "./env.js";
const { Pool } = pg;

const pool = new Pool({
  host: env.DB_HOST,
  user: env.DB_USER,
  port: env.DB_PORT,
  password: env.DB_PASSWORD,
  database: env.DB_NAME
});

pool.on("connect", () => {
  console.log("Connected to postgreSQL");
});

pool.on("error", (error) => {
  console.error("Unexpected database error:", error);
});
export default pool;
