import { Role } from "@prisma/client";
import { classRepository } from "../repositories/class.repository";
import { userRepository } from "../repositories/user.repository";
import { ApiError } from "../utils/apiError";
import { getPagination } from "../utils/pagination";

export const classService = {
  create: async (input: { name: string; trainerId: string; startTime: string; capacity: number }) => {
    const trainer = await userRepository.findById(input.trainerId);
    if (!trainer || trainer.role !== Role.TRAINER) {
      throw new ApiError(400, "Trainer not found");
    }

    return classRepository.create({
      name: input.name,
      trainer: { connect: { id: input.trainerId } },
      startTime: new Date(input.startTime),
      capacity: input.capacity
    });
  },

  list: async (params: { page?: string; pageSize?: string; trainerId?: string }) => {
    const pagination = getPagination(params.page, params.pageSize);
    const [items, total] = await Promise.all([
      classRepository.list({ trainerId: params.trainerId, skip: pagination.skip, take: pagination.take }),
      classRepository.count({ trainerId: params.trainerId })
    ]);

    return {
      items,
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  },

  getById: async (id: string) => {
    const gymClass = await classRepository.findById(id);
    if (!gymClass) {
      throw new ApiError(404, "Class not found");
    }
    return gymClass;
  },

  update: async (id: string, input: { name?: string; trainerId?: string; startTime?: string; capacity?: number }) => {
    if (input.trainerId) {
      const trainer = await userRepository.findById(input.trainerId);
      if (!trainer || trainer.role !== Role.TRAINER) {
        throw new ApiError(400, "Trainer not found");
      }
    }

    return classRepository.update(id, {
      name: input.name,
      trainer: input.trainerId ? { connect: { id: input.trainerId } } : undefined,
      startTime: input.startTime ? new Date(input.startTime) : undefined,
      capacity: input.capacity
    });
  },

  delete: async (id: string) => {
    await classRepository.delete(id);
  }
};
