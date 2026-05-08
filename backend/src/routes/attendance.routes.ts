import { Router } from "express";
import { createAttendance, deleteAttendance, listAttendance, qrCheckIn } from "../controllers/attendance.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { Role } from "@prisma/client";
import { validate } from "../middleware/validate";
import { createAttendanceSchema, qrCheckInSchema } from "../validators/attendance.validators";

const router = Router();

router.use(authMiddleware);
router.get("/", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), listAttendance);
router.post("/", requireRoles(Role.ADMIN, Role.TRAINER), validate(createAttendanceSchema), createAttendance);
router.post("/qr", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), validate(qrCheckInSchema), qrCheckIn);
router.delete("/:id", requireRoles(Role.ADMIN), deleteAttendance);

export default router;
