import { Router } from "express";
import { Role } from "@prisma/client";
import {
  cancelMemberPlannedVisit,
  createMemberPlannedVisit,
  getMemberCrowdNow,
  getMemberCrowdToday,
  getMemberCrowdWeek,
  listMemberPlannedVisits
} from "../controllers/smartGym.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { cancelPlannedVisitSchema, createPlannedVisitSchema } from "../validators/plannedVisit.validators";

const router = Router();

router.use(authMiddleware, requireRoles(Role.CLIENT));
router.get("/crowd/now", getMemberCrowdNow);
router.get("/crowd/today", getMemberCrowdToday);
router.get("/crowd/week", getMemberCrowdWeek);
router.get("/planned-visits", listMemberPlannedVisits);
router.post("/planned-visits", validate(createPlannedVisitSchema), createMemberPlannedVisit);
router.patch("/planned-visits/:id/cancel", validate(cancelPlannedVisitSchema), cancelMemberPlannedVisit);

export default router;
