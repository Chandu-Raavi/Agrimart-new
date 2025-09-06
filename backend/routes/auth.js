import express from "express";
import { signup, verifyOtp, login } from "../controllers/authController.js";

const router = express.Router();

// ---------------- AUTH ROUTES ----------------
router.post("/signup", signup);        // User Signup
router.post("/login", login);          // Login (Admin + User with OTP)
router.post("/verify-otp", verifyOtp); // OTP Verification for User

export default router;
