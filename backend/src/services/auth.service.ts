import { Role } from "@prisma/client";
import { userRepository } from "../repositories/user.repository";
import { ApiError } from "../utils/apiError";
import { hashPassword, comparePassword } from "../utils/password";
import { signToken } from "../utils/jwt";

export const authService = {
  register: async (input: {
    name: string;
    email: string;
    password: string;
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
      role: Role.CLIENT,
      phone: input.phone
    });

    const token = signToken({ id: user.id, role: user.role, email: user.email });
    return { token, user: sanitizeUser(user) };
  },

  login: async (email: string, password: string) => {
    const user = await userRepository.findByEmail(email.trim().toLowerCase());
    if (!user) {
      throw new ApiError(401, "Invalid credentials");
    }

    const valid = await comparePassword(password, user.password);
    if (!valid) {
      throw new ApiError(401, "Invalid credentials");
    }

    const token = signToken({ id: user.id, role: user.role, email: user.email });
    return { token, user: sanitizeUser(user) };
  },

  changePassword: async (userId: string, currentPassword: string, newPassword: string) => {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const valid = await comparePassword(currentPassword, user.password);
    if (!valid) {
      throw new ApiError(401, "Current password is incorrect");
    }

    const hashed = await hashPassword(newPassword);
    await userRepository.update(userId, { password: hashed });
  }
};

const sanitizeUser = (user: { password: string } & Record<string, unknown>) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password, ...rest } = user;
  return rest;
};
