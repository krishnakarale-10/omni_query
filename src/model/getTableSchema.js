import { pool } from "../db/db_connection.js";

/**
 * Fetches the schema of all tables in the database.
 * Returns a formatted string like:
 *
 *   Table: students
 *   Columns: id (integer), name (varchar), score (numeric) ...
 *
 *   Table: teachers
 *   Columns: id (integer), name (varchar), salary (numeric) ...
 *
 * This string is injected into the prompt so the AI knows
 * exactly what tables and columns exist before writing SQL.
 *
 * @returns {Promise<string>} - Human-readable schema description
 */
export async function getTableSchema() {
  // information_schema.columns is a built-in PostgreSQL view
  // that lists every column in every table
  const result = await pool.query(`
    SELECT 
      table_name,
      column_name,
      data_type
    FROM information_schema.columns
    WHERE table_schema = 'public'
    ORDER BY table_name, ordinal_position
  `);
 
  // Group columns by table name
  const tables = {};
  for (const row of result.rows) {
    if (!tables[row.table_name]) {
      tables[row.table_name] = [];
    }
    tables[row.table_name].push(`${row.column_name} (${row.data_type})`);
  }
 
  // Format into a readable string for the prompt
  return Object.entries(tables)
    .map(([table, columns]) =>
      `Table: ${table}\nColumns: ${columns.join(", ")}`
    )
    .join("\n\n");
}