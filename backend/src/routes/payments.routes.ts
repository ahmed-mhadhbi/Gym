import { Router } from "express";
import { createPayment, deletePayment, listPayments, updatePayment, exportPayments } from "../controllers/payments.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { createPaymentSchema, updatePaymentSchema } from "../validators/payment.validators";
import { Role } from "@prisma/client";

const router = Router();

router.use(authMiddleware);
router.get("/", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), listPayments);
router.get("/export", requireRoles(Role.ADMIN), exportPayments);
router.post("/", requireRoles(Role.ADMIN, Role.TRAINER), validate(createPaymentSchema), createPayment);
router.patch("/:id", requireRoles(Role.ADMIN), validate(updatePaymentSchema), updatePayment);
router.delete("/:id", requireRoles(Role.ADMIN), deletePayment);

export default router;
