import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";

export const classRepository = {
  create: (data: Prisma.GymClassCreateInput) => prisma.gymClass.create({ data }),
  findById: (id: string) =>
    prisma.gymClass.findUnique({
      where: { id },
      include: { trainer: true, bookings: { include: { member: { include: { user: true } } } } }
    }),
  list: (params: { trainerId?: string; skip: number; take: number }) => {
    const { trainerId, skip, take } = params;
    return prisma.gymClass.findMany({
      where: { trainerId: trainerId ?? undefined },
      include: { trainer: true, bookings: true },
      skip,
      take,
      orderBy: { startTime: "asc" }
    });
  },
  count: (params: { trainerId?: string }) =>
    prisma.gymClass.count({ where: { trainerId: params.trainerId ?? undefined } }),
  update: (id: string, data: Prisma.GymClassUpdateInput) =>
    prisma.gymClass.update({ where: { id }, data }),
  delete: (id: string) => prisma.gymClass.delete({ where: { id } })
};
