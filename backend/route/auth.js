import express from "express";
import { sendOtp, verifyOtp } from "../controller/authentic.js";

const router = express.Router();

router.post("/register", sendOtp);      // Step 1: send OTP
router.post("/verify-otp", verifyOtp);  // Step 2: verify OTP & register

export default router;
