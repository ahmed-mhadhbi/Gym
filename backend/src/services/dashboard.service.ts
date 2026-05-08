import dayjs from "dayjs";
import { prisma } from "../config/prisma";

export const dashboardService = {
  getAdminDashboard: async () => {
    const now = dayjs();
    const monthStart = now.startOf("month").toDate();
    const expiringDate = now.add(7, "day").toDate();
    const todayStart = now.startOf("day").toDate();

    const [totalMembers, activeMemberships, monthlyRevenue, expiringMemberships, dailyCheckIns] =
      await Promise.all([
        prisma.member.count(),
        prisma.member.count({ where: { status: "ACTIVE" } }),
        prisma.payment.aggregate({
          where: { paymentDate: { gte: monthStart } },
          _sum: { amount: true }
        }),
        prisma.member.count({ where: { endDate: { lte: expiringDate, gte: now.toDate() } } }),
        prisma.attendance.count({ where: { checkInTime: { gte: todayStart } } })
      ]);

    const classAttendance = await prisma.booking.count();

    const trainerPerformance = await prisma.user.findMany({
      where: { role: "TRAINER" },
      select: {
        id: true,
        name: true,
        trainerClasses: { select: { id: true, bookings: true } }
      }
    });

    const trainerStats = trainerPerformance.map((trainer) => {
      const classes = trainer.trainerClasses.length;
      const attendance = trainer.trainerClasses.reduce(
        (sum, classItem) => sum + classItem.bookings.length,
        0
      );
      return {
        trainerId: trainer.id,
        name: trainer.name,
        classes,
        attendance
      };
    });

    const revenueChart = await buildMonthlySeries("payment");
    const memberGrowthChart = await buildMonthlySeries("member");
    const attendanceChart = await buildDailyAttendanceSeries();

    return {
      metrics: {
        totalMembers,
        activeMemberships,
        monthlyRevenue: monthlyRevenue._sum.amount ?? 0,
        expiringMemberships,
        dailyCheckIns,
        classAttendance
      },
      trainerPerformance: trainerStats,
      charts: {
        revenue: revenueChart,
        memberGrowth: memberGrowthChart,
        attendance: attendanceChart
      }
    };
  }
};

const buildMonthlySeries = async (type: "payment" | "member") => {
  const now = dayjs();
  const start = now.subtract(5, "month").startOf("month");
  const months = Array.from({ length: 6 }, (_, i) => start.add(i, "month"));

  if (type === "payment") {
    const payments = await prisma.payment.findMany({
      where: { paymentDate: { gte: start.toDate() } },
      select: { paymentDate: true, amount: true }
    });

    return months.map((month) => {
      const total = payments
        .filter((p) => dayjs(p.paymentDate).isSame(month, "month"))
        .reduce((sum, p) => sum + p.amount, 0);
      return { label: month.format("MMM"), value: total };
    });
  }

  const members = await prisma.member.findMany({
    where: { startDate: { gte: start.toDate() } },
    select: { startDate: true }
  });

  return months.map((month) => {
    const total = members.filter((m) => dayjs(m.startDate).isSame(month, "month")).length;
    return { label: month.format("MMM"), value: total };
  });
};

const buildDailyAttendanceSeries = async () => {
  const now = dayjs();
  const start = now.subtract(6, "day").startOf("day");
  const days = Array.from({ length: 7 }, (_, i) => start.add(i, "day"));

  const attendance = await prisma.attendance.findMany({
    where: { checkInTime: { gte: start.toDate() } },
    select: { checkInTime: true }
  });

  return days.map((day) => {
    const total = attendance.filter((a) => dayjs(a.checkInTime).isSame(day, "day")).length;
    return { label: day.format("ddd"), value: total };
  });
};
