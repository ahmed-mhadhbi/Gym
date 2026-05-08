import { Router } from "express";
import { createUser, listUsers, updateUser, deleteUser, uploadAvatar } from "../controllers/users.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { createUserSchema, updateUserSchema } from "../validators/user.validators";
import { upload } from "../middleware/upload";
import { requireSelfOrAdmin } from "../middleware/ownership";
import { Role } from "@prisma/client";

const router = Router();

router.get("/", authMiddleware, requireRoles(Role.ADMIN), listUsers);
router.post("/", authMiddleware, requireRoles(Role.ADMIN), validate(createUserSchema), createUser);
router.patch("/:id", authMiddleware, requireRoles(Role.ADMIN), validate(updateUserSchema), updateUser);
router.delete("/:id", authMiddleware, requireRoles(Role.ADMIN), deleteUser);
router.post(
  "/:id/avatar",
  authMiddleware,
  requireSelfOrAdmin,
  upload.single("file"),
  uploadAvatar
);

export default router;
