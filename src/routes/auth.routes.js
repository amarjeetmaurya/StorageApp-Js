import express from "express";
// Controllers 
<<<<<<< HEAD
import { loginWithGoogle, requestOtpController, verifyOtpController, completeSignupController, loginController, loginWithGithub } from "../controllers/auth.controller.js"; 
=======
import { loginWithGoogle, requestOtpController, verifyOtpController, completeSignupController, loginController } from "../controllers/auth.controller.js"; 
>>>>>>> 48919e5d0164543e855841908a1113b5be55d8d8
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

<<<<<<< HEAD

// ============== login with google ==========
router.post("/google", loginWithGoogle);

// ============== login with gitub ==========
router.post("/google", loginWithGithub);
=======

// ============== login with google ==========
router.post("/google", loginWithGoogle);
>>>>>>> 48919e5d0164543e855841908a1113b5be55d8d8

export default router;
