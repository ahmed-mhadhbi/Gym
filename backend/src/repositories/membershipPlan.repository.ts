import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";

export const membershipPlanRepository = {
  create: (data: Prisma.MembershipPlanCreateInput) => prisma.membershipPlan.create({ data }),
  findById: (id: string) => prisma.membershipPlan.findUnique({ where: { id } }),
  findByName: (name: string) => prisma.membershipPlan.findUnique({ where: { name } }),
  list: () => prisma.membershipPlan.findMany({ orderBy: { price: "asc" } }),
  update: (id: string, data: Prisma.MembershipPlanUpdateInput) =>
    prisma.membershipPlan.update({ where: { id }, data }),
  delete: (id: string) => prisma.membershipPlan.delete({ where: { id } })
};
