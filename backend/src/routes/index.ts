import { Router } from "express";
import authRoutes from "./auth.routes";
import userRoutes from "./users.routes";
import memberRoutes from "./members.routes";
import planRoutes from "./membershipPlans.routes";
import paymentRoutes from "./payments.routes";
import classRoutes from "./classes.routes";
import bookingRoutes from "./bookings.routes";
import workoutRoutes from "./workouts.routes";
import attendanceRoutes from "./attendance.routes";
import dashboardRoutes from "./dashboard.routes";
import notificationRoutes from "./notifications.routes";
import memberSmartRoutes from "./memberSmart.routes";
import adminSmartRoutes from "./adminSmart.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/members", memberRoutes);
router.use("/plans", planRoutes);
router.use("/payments", paymentRoutes);
router.use("/classes", classRoutes);
router.use("/bookings", bookingRoutes);
router.use("/workouts", workoutRoutes);
router.use("/attendance", attendanceRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/notifications", notificationRoutes);
router.use("/member", memberSmartRoutes);
router.use("/admin", adminSmartRoutes);

export default router;
