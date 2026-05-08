import dayjs from "dayjs";
import { prisma } from "../config/prisma";

export const notificationService = {
  getAdminAlerts: async () => {
    const soon = dayjs().add(7, "day").toDate();
    const expiring = await prisma.member.findMany({
      where: { endDate: { lte: soon } },
      include: { user: true }
    });

    return expiring.map((member) => ({
      type: "membership_expiring",
      memberId: member.id,
      name: member.user.name,
      endDate: member.endDate
    }));
  },

  getClientAlerts: async (memberId: string) => {
    const member = await prisma.member.findUnique({ where: { id: memberId } });
    if (!member) {
      return [];
    }

    const bookings = await prisma.booking.findMany({
      where: { memberId },
      include: { gymClass: true }
    });

    const upcoming = bookings
      .filter((booking) => dayjs(booking.gymClass.startTime).isAfter(dayjs()))
      .slice(0, 3)
      .map((booking) => ({
        type: "class_reminder",
        classId: booking.classId,
        startTime: booking.gymClass.startTime,
        name: booking.gymClass.name
      }));

    const expiringSoon = dayjs(member.endDate).diff(dayjs(), "day") <= 7;

    return [
      ...upcoming,
      ...(expiringSoon
        ? [
            {
              type: "membership_expiring",
              endDate: member.endDate
            }
          ]
        : [])
    ];
  }
};
