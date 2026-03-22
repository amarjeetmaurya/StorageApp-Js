import express from "express";
// Controllers
import {
  loginWithGoogle,
  requestOtpController,
  verifyOtpController,
  completeSignupController,
  loginController,
  loginWithGithub,
} from "../controllers/auth.controller.js";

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
  completeSignupController,
);

// ============== login ============
router.post("/login/start", loginController);

// ============== login with google ==========
router.post("/google", loginWithGoogle);


// ============== login with gitub ==========
router.get("/github", (req, res) => {
  res.redirect(
    `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=user`,
  );
});


router.get("/github/callback", loginWithGithub);

export default router;
