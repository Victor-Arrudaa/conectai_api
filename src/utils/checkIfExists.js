import pool from "../db/db.js";

export const checkIfExists = async (table, key, value) => {
    const query = `SELECT 1 FROM ${table} WHERE ${key} = $1 LIMIT 1`;
    const result = await pool.query(query, [value]);
    return result.rowCount > 0;
};
