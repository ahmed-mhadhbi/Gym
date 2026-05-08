import { Router } from "express";
import { getAdminNotifications, getClientNotifications } from "../controllers/notifications.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { Role } from "@prisma/client";

const router = Router();

router.use(authMiddleware);
router.get("/admin", requireRoles(Role.ADMIN), getAdminNotifications);
router.get("/client/:memberId", requireRoles(Role.CLIENT), getClientNotifications);

export default router;
