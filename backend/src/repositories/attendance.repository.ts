import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";

export const attendanceRepository = {
  create: (data: Prisma.AttendanceCreateInput) =>
    prisma.attendance.create({ data, include: { member: { include: { user: true } } } }),
  list: (params: { memberId?: string; skip: number; take: number }) => {
    const { memberId, skip, take } = params;
    return prisma.attendance.findMany({
      where: { memberId: memberId ?? undefined },
      include: { member: { include: { user: true } } },
      skip,
      take,
      orderBy: { checkInTime: "desc" }
    });
  },
  count: (params: { memberId?: string }) =>
    prisma.attendance.count({ where: { memberId: params.memberId ?? undefined } }),
  delete: (id: string) => prisma.attendance.delete({ where: { id } })
};
