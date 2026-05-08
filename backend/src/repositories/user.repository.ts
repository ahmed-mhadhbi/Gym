import { prisma } from "../config/prisma";
import { Prisma, Role } from "@prisma/client";

export const userRepository = {
  create: (data: Prisma.UserCreateInput) => prisma.user.create({ data }),
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),
  findById: (id: string) => prisma.user.findUnique({ where: { id } }),
  list: (params: { search?: string; role?: Role; skip: number; take: number }) => {
    const { search, role, skip, take } = params;
    return prisma.user.findMany({
      where: {
        role: role ?? undefined,
        OR: search
          ? [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } }
            ]
          : undefined
      },
      skip,
      take,
      orderBy: { createdAt: "desc" }
    });
  },
  count: (params: { search?: string; role?: Role }) => {
    const { search, role } = params;
    return prisma.user.count({
      where: {
        role: role ?? undefined,
        OR: search
          ? [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } }
            ]
          : undefined
      }
    });
  },
  update: (id: string, data: Prisma.UserUpdateInput) =>
    prisma.user.update({ where: { id }, data }),
  delete: (id: string) => prisma.user.delete({ where: { id } })
};
