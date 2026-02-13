import express from "express";
// Controllers 
import { loginWithGoogle, requestOtpController, verifyOtpController, completeSignupController, loginController, loginWithGithub } from "../controllers/auth.controller.js"; 

// Middlewares 
import requireOtpSession from "../middlewares/requireOtpSession.js";

const router = express.Router();


// ============== request OTP ===============
router.post("/otp/request", requestOtpController);


// ============== verify OTP ===============
router.post("/otp/verify", verifyOtpController);


// ============== complete signup ============
router.post(
  "/signup/complete",
  requireOtpSession("SIGNUP"),
  completeSignupController
);


// ============== login ============
router.post("/login/start", loginController);


// ============== login with google ==========
router.post("/google", loginWithGoogle);

// ============== login with gitub ==========
router.post("/google", loginWithGithub);

// ============== login with google ==========
router.post("/google", loginWithGoogle);

export default router;
