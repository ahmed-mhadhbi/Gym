import { Router } from "express";
import { getAdminDashboard } from "../controllers/dashboard.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { Role } from "@prisma/client";

const router = Router();

router.get("/admin", authMiddleware, requireRoles(Role.ADMIN), getAdminDashboard);

export default router;
