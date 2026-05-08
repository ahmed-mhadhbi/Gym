import { Router } from "express";
import { createPlan, deletePlan, listPlans, updatePlan } from "../controllers/membershipPlans.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { Role } from "@prisma/client";
import { validate } from "../middleware/validate";
import { createPlanSchema, updatePlanSchema } from "../validators/plan.validators";

const router = Router();

router.get("/", authMiddleware, listPlans);
router.post("/", authMiddleware, requireRoles(Role.ADMIN), validate(createPlanSchema), createPlan);
router.patch("/:id", authMiddleware, requireRoles(Role.ADMIN), validate(updatePlanSchema), updatePlan);
router.delete("/:id", authMiddleware, requireRoles(Role.ADMIN), deletePlan);

export default router;
