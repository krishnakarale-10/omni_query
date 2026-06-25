import { pool } from "./db_connection.js";

export const runQuery=async (sql)=>{
 const result = await pool.query(sql);
 return result.rows;
} 