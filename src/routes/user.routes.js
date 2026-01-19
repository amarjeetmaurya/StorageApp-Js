import express from "express";
import { logout, logoutAll } from "../controllers/user.controller.js";
import checkAuth from "../middlewares/authMiddleware.js";
import { getCurrentUser } from "../controllers/user.controller.js";

const router = express.Router();

// ============== get current user ============
router.get("/", checkAuth, getCurrentUser);


// ================= logout ==================
router.post("/logout", logout);


// ============== logout all =================
router.post("/logout-all", logoutAll);

export default router;