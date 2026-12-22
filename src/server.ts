import app from "./app.js";
import "dotenv/config";
import pool from "./config/db.js";
import { env } from "./config/env.js";
const PORT = env.PORT || 3000;

const startServer = async () => {
  try {
    await pool.query("select 1");
    console.log("Database connected successfully.");
    app.listen(PORT, () => {
      console.log(`server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
