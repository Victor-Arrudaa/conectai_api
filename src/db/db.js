import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

export const testDbConnection = async () => {
    try {
        await pool.query("SELECT 1");
        console.log("Database connection successful!");
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

export default pool;
