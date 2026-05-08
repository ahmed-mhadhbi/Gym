import { Router } from "express";
import {
  createMember,
  deleteMember,
  getMember,
  getMemberByUser,
  listMembers,
  updateMember,
  getMemberQr,
  exportMembers
} from "../controllers/members.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { Role } from "@prisma/client";
import { validate } from "../middleware/validate";
import { createMemberSchema, updateMemberSchema } from "../validators/member.validators";

const router = Router();

router.use(authMiddleware);
router.get("/", requireRoles(Role.ADMIN, Role.TRAINER), listMembers);
router.get("/export", requireRoles(Role.ADMIN), exportMembers);
router.get("/user/:userId", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), getMemberByUser);
router.get("/:id", requireRoles(Role.ADMIN, Role.TRAINER), getMember);
router.post("/", requireRoles(Role.ADMIN), validate(createMemberSchema), createMember);
router.patch("/:id", requireRoles(Role.ADMIN), validate(updateMemberSchema), updateMember);
router.delete("/:id", requireRoles(Role.ADMIN), deleteMember);
router.get("/:id/qr", requireRoles(Role.ADMIN, Role.TRAINER), getMemberQr);

export default router;
