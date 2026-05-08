import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";

export const workoutRepository = {
  create: (data: Prisma.WorkoutCreateInput) =>
    prisma.workout.create({ data, include: { exercises: true, member: { include: { user: true } }, trainer: true } }),
  findById: (id: string) =>
    prisma.workout.findUnique({
      where: { id },
      include: { exercises: true, member: { include: { user: true } }, trainer: true }
    }),
  list: (params: { memberId?: string; trainerId?: string; skip: number; take: number }) => {
    const { memberId, trainerId, skip, take } = params;
    return prisma.workout.findMany({
      where: {
        memberId: memberId ?? undefined,
        trainerId: trainerId ?? undefined
      },
      include: { exercises: true, member: { include: { user: true } }, trainer: true },
      skip,
      take,
      orderBy: { date: "desc" }
    });
  },
  count: (params: { memberId?: string; trainerId?: string }) =>
    prisma.workout.count({
      where: {
        memberId: params.memberId ?? undefined,
        trainerId: params.trainerId ?? undefined
      }
    }),
  update: (id: string, data: Prisma.WorkoutUpdateInput) =>
    prisma.workout.update({ where: { id }, data, include: { exercises: true } }),
  delete: (id: string) => prisma.workout.delete({ where: { id } })
};
