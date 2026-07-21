import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";

export const bookingRepository = {
  create: (data: Prisma.BookingCreateInput) => prisma.booking.create({ data }),
  findById: (id: string) =>
    prisma.booking.findUnique({
      where: { id },
      include: { gymClass: { include: { trainer: true } }, member: { include: { user: true } } }
    }),
  findForClassAndMember: (classId: string, memberId: string) =>
    prisma.booking.findUnique({
      where: { classId_memberId: { classId, memberId } }
    }),
  list: (params: { memberId?: string; classId?: string; skip: number; take: number }) => {
    const { memberId, classId, skip, take } = params;
    return prisma.booking.findMany({
      where: {
        memberId: memberId ?? undefined,
        classId: classId ?? undefined
      },
      include: { gymClass: { include: { trainer: true } }, member: { include: { user: true } } },
      skip,
      take,
      orderBy: { createdAt: "desc" }
    });
  },
  count: (params: { memberId?: string; classId?: string }) =>
    prisma.booking.count({
      where: {
        memberId: params.memberId ?? undefined,
        classId: params.classId ?? undefined
      }
    }),
  delete: (id: string) => prisma.booking.delete({ where: { id } })
};
