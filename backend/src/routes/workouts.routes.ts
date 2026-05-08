import { Router } from "express";
import { createWorkout, deleteWorkout, getWorkout, listWorkouts, updateWorkout } from "../controllers/workouts.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { Role } from "@prisma/client";
import { validate } from "../middleware/validate";
import { createWorkoutSchema, updateWorkoutSchema } from "../validators/workout.validators";

const router = Router();

router.use(authMiddleware);
router.get("/", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), listWorkouts);
router.get("/:id", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), getWorkout);
router.post("/", requireRoles(Role.ADMIN, Role.TRAINER), validate(createWorkoutSchema), createWorkout);
router.patch("/:id", requireRoles(Role.ADMIN, Role.TRAINER), validate(updateWorkoutSchema), updateWorkout);
router.delete("/:id", requireRoles(Role.ADMIN, Role.TRAINER), deleteWorkout);

export default router;
