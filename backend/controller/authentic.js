import User from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

// Temporary storage for OTPs (better: use Redis or DB)
let otpStore = {};

// Step 1: send OTP to email
export const sendOtp = async (req, res) => {
  try {
    const { name, email, phone, studentId, location, password } = req.body;

    // check if user exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "Email already registered" });

    // hash password now (will save later)
    const hashed = await bcrypt.hash(password, 10);

    // generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // store OTP + user data temporarily
    otpStore[email] = {
      otp,
      userData: { name, email, phone, studentId, location, password: hashed },
      expires: Date.now() + 5 * 60 * 1000, // 5 minutes
    };

    // send OTP via email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"UniMate" <${process.env.MAIL_USER}>`,
      to: email,
      subject: "Your UniMate Verification Code",
      html: `<p>Your verification code is: <b>${otp}</b></p>`,
    });

    res.json({ msg: "Verification code sent to email." });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Step 2: verify OTP and register
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = otpStore[email];
    if (!record) return res.status(400).json({ msg: "No OTP found. Please register again." });

    if (record.expires < Date.now()) return res.status(400).json({ msg: "OTP expired. Try again." });

    if (record.otp !== otp) return res.status(400).json({ msg: "Invalid OTP." });

    // save user to DB
    const newUser = new User({
      ...record.userData,
      isVerified: true,
    });
    await newUser.save();

    // cleanup
    delete otpStore[email];

    res.json({ msg: "Registration successful!" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
