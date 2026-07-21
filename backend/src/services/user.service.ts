import { Role } from "@prisma/client";
import { userRepository } from "../repositories/user.repository";
import { ApiError } from "../utils/apiError";
import { getPagination } from "../utils/pagination";
import { hashPassword } from "../utils/password";

export const userService = {
  create: async (input: {
    name: string;
    email: string;
    password: string;
    role: Role;
    phone?: string;
  }) => {
    const email = input.email.trim().toLowerCase();
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw new ApiError(409, "Email already registered");
    }

    const passwordHash = await hashPassword(input.password);
    const user = await userRepository.create({
      name: input.name,
      email,
      password: passwordHash,
      role: input.role,
      phone: input.phone
    });

    return sanitizeUser(user);
  },

  list: async (params: { page?: string; pageSize?: string; search?: string; role?: Role }) => {
    const { page, pageSize } = params;
    const pagination = getPagination(page, pageSize);
    const [items, total] = await Promise.all([
      userRepository.list({
        search: params.search,
        role: params.role,
        skip: pagination.skip,
        take: pagination.take
      }),
      userRepository.count({ search: params.search, role: params.role })
    ]);

    return {
      items: items.map(sanitizeUser),
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  },

  update: async (id: string, input: { name?: string; email?: string; role?: Role; phone?: string; profileImageUrl?: string }) => {
    const user = await userRepository.update(id, {
      ...input,
      email: input.email?.trim().toLowerCase()
    });
    return sanitizeUser(user);
  },

  delete: async (id: string) => {
    await userRepository.delete(id);
  }
};

const sanitizeUser = (user: { password: string } & Record<string, unknown>) => {
  const { password, ...rest } = user;
  return rest;
};
