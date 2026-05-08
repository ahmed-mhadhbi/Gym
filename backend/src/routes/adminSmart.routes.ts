import { Router } from "express";
import { Role } from "@prisma/client";
import { getAdminCrowdPlannedVisits, getAdminSmartDashboard } from "../controllers/smartGym.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";

const router = Router();

router.use(authMiddleware, requireRoles(Role.ADMIN));
router.get("/smart-dashboard", getAdminSmartDashboard);
router.get("/crowd/planned-visits", getAdminCrowdPlannedVisits);

export default router;
