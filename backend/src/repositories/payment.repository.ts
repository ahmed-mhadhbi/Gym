import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";

export const paymentRepository = {
  create: (data: Prisma.PaymentCreateInput) => prisma.payment.create({ data }),
  findById: (id: string) =>
    prisma.payment.findUnique({ where: { id }, include: { member: { include: { user: true } } } }),
  list: (params: { memberId?: string; skip: number; take: number }) => {
    const { memberId, skip, take } = params;
    return prisma.payment.findMany({
      where: { memberId: memberId ?? undefined },
      include: { member: { include: { user: true } } },
      skip,
      take,
      orderBy: { paymentDate: "desc" }
    });
  },
  count: (params: { memberId?: string }) =>
    prisma.payment.count({ where: { memberId: params.memberId ?? undefined } }),
  update: (id: string, data: Prisma.PaymentUpdateInput) =>
    prisma.payment.update({ where: { id }, data }),
  delete: (id: string) => prisma.payment.delete({ where: { id } })
};
