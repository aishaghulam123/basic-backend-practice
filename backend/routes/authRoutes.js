import { Router } from "express";
import { signup, login, forgotPassword, resetPassword, userProfile, updateProfile } from "../controller/authController.js";
import { middlewareToProtect } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// protected: token chahiye
router.get("/profile", middlewareToProtect, userProfile);
router.put("/profile", middlewareToProtect, updateProfile);

export default router;
