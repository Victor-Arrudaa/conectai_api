import bcrypt from "bcrypt";
import pool from "../db/db.js";
import { checkIfExists } from "../utils/checkIfExists.js";
import jwt from "jsonwebtoken";

export const createUser = async (username, email, password) => {
    const emailExists = await checkIfExists("users", "email", email);
    const usernameExists = await checkIfExists("users", "username", username);
    if (emailExists) {
        const error = new Error("Email already in use");
        error.status = 400;
        throw error;
    }
    if (usernameExists) {
        const error = new Error("Username already in use");
        error.status = 400;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *",
        [username, email, hashedPassword]
    );

    return result.rows[0];
};

export const getUserById = async (id) => {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    if (result.rows.length === 0) {
        const error = new Error("User not found");
        error.status = 404;
        throw error;
    }
    return result.rows[0];
};

export const authenticateUser = async (email, password) => {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
        email,
    ]);
    if (result.rows.length === 0) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }

    const user = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
        expiresIn: "24h",
    });

    return { user, token };
};
