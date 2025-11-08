import * as userService from "../services/userService.js";

export const getUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const user = await userService.getUserById(id);
        res.status(200).json(user);
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message });
    }
};

export const createUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const user = await userService.createUser(username, email, password);
        res.status(201).json(user);
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message });
    }
};

export const authenticateUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await userService.authenticateUser(email, password);
        res.status(200).json(user);
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message });
    }
};
