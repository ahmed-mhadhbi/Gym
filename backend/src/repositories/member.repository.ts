import { prisma } from "../config/prisma";
import { MembershipStatus, Prisma } from "@prisma/client";

export const memberRepository = {
  create: (data: Prisma.MemberCreateInput) => prisma.member.create({ data }),
  findById: (id: string) =>
    prisma.member.findUnique({
      where: { id },
      include: { user: true, membershipPlan: true }
    }),
  findByUserId: (userId: string) =>
    prisma.member.findUnique({
      where: { userId },
      include: { user: true, membershipPlan: true }
    }),
  list: (params: {
    search?: string;
    status?: MembershipStatus;
    planId?: string;
    skip: number;
    take: number;
  }) => {
    const { search, status, planId, skip, take } = params;
    return prisma.member.findMany({
      where: {
        status: status ?? undefined,
        membershipPlanId: planId ?? undefined,
        user: search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } }
              ]
            }
          : undefined
      },
      include: { user: true, membershipPlan: true },
      skip,
      take,
      orderBy: { startDate: "desc" }
    });
  },
  count: (params: { search?: string; status?: MembershipStatus; planId?: string }) => {
    const { search, status, planId } = params;
    return prisma.member.count({
      where: {
        status: status ?? undefined,
        membershipPlanId: planId ?? undefined,
        user: search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } }
              ]
            }
          : undefined
      }
    });
  },
  update: (id: string, data: Prisma.MemberUpdateInput) =>
    prisma.member.update({ where: { id }, data }),
  delete: (id: string) => prisma.member.delete({ where: { id } })
};
