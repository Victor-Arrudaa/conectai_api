import { Router } from "express";
import * as userController from "../controllers/userController.js";

const router = Router();
const { getUserById, createUser, authenticateUser } = userController;

router.get("/:id", getUserById);
router.post("/register", createUser);
router.post("/login", authenticateUser);

export default router;
