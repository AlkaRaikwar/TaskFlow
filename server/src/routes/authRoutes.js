import { Router } from "express";
import { login, register, getCurrentUser } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { authRateLimit } from "../middleware/authRateLimit.js";
const router = Router();
router.post("/register", authRateLimit, asyncHandler(register));
router.post("/login", authRateLimit, asyncHandler(login));
// BUG FIX SV-013: Current-user endpoint rehydrates the frontend session after refresh.
router.get("/me", protect, asyncHandler(getCurrentUser));
export default router;
