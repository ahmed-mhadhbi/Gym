import { Router } from "express";
import { login, register, me, changePassword } from "../controllers/auth.controller";
import { validate } from "../middleware/validate";
import { authMiddleware } from "../middleware/auth";
import { loginSchema, registerSchema, changePasswordSchema } from "../validators/auth.validators";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/me", authMiddleware, me);
router.post("/change-password", authMiddleware, validate(changePasswordSchema), changePassword);

export default router;
