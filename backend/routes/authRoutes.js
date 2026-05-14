import express from "express";
import authMiddleware from "../middlwere/authMiddleware.js";
import { registerUser, loginUser ,getMe } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me" ,authMiddleware, getMe);

export default router;
