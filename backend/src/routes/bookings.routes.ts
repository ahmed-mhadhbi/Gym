import { Router } from "express";
import { createBooking, cancelBooking, listBookings } from "../controllers/bookings.controller";
import { authMiddleware } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { Role } from "@prisma/client";
import { validate } from "../middleware/validate";
import { createBookingSchema } from "../validators/booking.validators";

const router = Router();

router.use(authMiddleware);
router.get("/", requireRoles(Role.ADMIN, Role.TRAINER, Role.CLIENT), listBookings);
router.post("/", requireRoles(Role.ADMIN, Role.CLIENT), validate(createBookingSchema), createBooking);
router.delete("/:id", requireRoles(Role.ADMIN, Role.CLIENT), cancelBooking);

export default router;
