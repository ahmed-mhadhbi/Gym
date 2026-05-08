import { Router } from "express";
import { createClass, deleteClass, getClass, listClasses, updateClass } from "../controllers/classes.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { Role } from "@prisma/client";
import { validate } from "../middleware/validate";
import { createClassSchema, updateClassSchema } from "../validators/class.validators";

const router = Router();

router.use(authMiddleware);
router.get("/", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), listClasses);
router.get("/:id", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), getClass);
router.post("/", requireRoles(Role.ADMIN, Role.TRAINER), validate(createClassSchema), createClass);
router.patch("/:id", requireRoles(Role.ADMIN, Role.TRAINER), validate(updateClassSchema), updateClass);
router.delete("/:id", requireRoles(Role.ADMIN), deleteClass);

export default router;
