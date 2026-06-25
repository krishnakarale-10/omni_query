import pg from "pg";
import { config } from "../constant.js";

const { Pool } = pg;

// This instance is created once when the file is first imported
export const pool = new Pool({
  connectionString: config.db.connectionString,
});

// Initial connection test
export async function connectDb() {
  try {
    const client = await pool.connect();
    console.log("✅ Database connected successfully");
    client.release();
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
}