// src/controllers/auth.controller.js
// import {requestOtp} from "../services/otp.service.js";
// import signupService from "../services/signup.service.js";
import { completeSignupService } from "../services/signup.service.js";
import { loginService } from "../services/login.service.js";
import User from "../models/User.js"; // your user schema
import { requestOtp, verifyOtp } from "../services/otp.service.js";
// import { setAuthCookies } from "../utils/cookie.js";
import { deleteSessionById, deleteAllSessionsForUser, findSessionById } from "../services/session.service.js";



// ============== request OTP ===============
export async function requestOtpController(req, res, next) {
  try {
    const { username, email, password } = req.body;
    if (!email && !password) {
      return res.status(400).json({ message: "Email required" });
    }
    // ✅ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already registered" });
    }

    const result = await requestOtp({ username, email, password });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// ============== verify OTP ===============
export async function verifyOtpController(req, res, next) {
  try {
    const { email, otp } = req.body;
    const result = await verifyOtp({ email, otp });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

//============= complete signup ===============
export async function completeSignupController(req, res, next) {
  try {
    const payload = req.otpSession;
    const result = await completeSignupService(payload.email);
    res.cookie("sid", result.session.id, {
      httpOnly: true,
      signed: true,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });
    res.json({ message: "Signup complete", user: result.user });
  } catch (err) {
    next(err);
  }
}

// ============== login ================
export async function loginController(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email && !password) {
      return res.status(400).json({ message: "Email required" });
    }
    // ✅ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "User not registered" });
    }

    const result = await loginService(email, password);
    console.log(result.session.id)
    res.cookie("sid", result.session.id, {
      httpOnly: true,
      signed: true,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });
    res.json({ message: "Signup complete", user: result.user });
  } catch (err) {
    next(err);
  }
}

// =============== Get User =================
export const getCurrentUser = (req, res) => {
  res.status(200).json({
    name: req.user.name,
    email: req.user.email,
    picture: req.user.picture,
    role: req.user.role,
  });
};



// ================= logout ==================
export const logout = async (req, res, next) => {
  try {
    const { sid } = req.signedCookies;
    await deleteSessionById(sid);
    res.clearCookie("sid");
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

// ============== logout all =================
export const logoutAll = async (req, res, next) => {
  try {
    const { sid } = req.signedCookies;
    const session = await findSessionById(sid);
    await deleteAllSessionsForUser(session.userId);
    res.clearCookie("sid");
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
