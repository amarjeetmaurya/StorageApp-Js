import express from "express";
// Controllers 
import { requestOtpController, verifyOtpController, completeSignupController, loginController, getCurrentUser } from "../controllers/auth.controller.js"; 
// Middlewares 
import requireOtpSession from "../middlewares/requireOtpSession.js";
import checkAuth from "../middlewares/authMiddleware.js";
import { logout, logoutAll } from "../controllers/auth.controller.js";


const router = express.Router();

router.post("/otp/request", requestOtpController);
router.post("/otp/verify", verifyOtpController);

router.post(
  "/signup/complete",
  requireOtpSession("SIGNUP"),
  completeSignupController
);

router.post("/login/start", (req,res,next) => {
  console.log("hey")
next();
},loginController);

router.get("/user", checkAuth, getCurrentUser);

// ================= logout ==================
router.post("/user/logout", logout);

// ============== logout all =================
router.post("/user/logout-all", logoutAll);


export default router;
