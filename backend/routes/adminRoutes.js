import { Router } from "express";
import { getAllUsers } from "../controller/adminController.js";
import { middlewareToProtect, authorize } from "../middlewares/authMiddleware.js";

const router = Router();

// is file ke sab routes: pehle login, phir admin hona zaroori
router.use(middlewareToProtect, authorize("admin"));

router.get("/users", getAllUsers);

export default router;
