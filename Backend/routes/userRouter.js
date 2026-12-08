import express from "express";
import { getUser } from "../controllers/userController.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

// REST style: /api/v2/users
router.get("/me", isAuthenticated, getUser);

export default router;
