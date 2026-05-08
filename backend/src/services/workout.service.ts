import { prisma } from "../config/prisma";
import { workoutRepository } from "../repositories/workout.repository";
import { memberRepository } from "../repositories/member.repository";
import { userRepository } from "../repositories/user.repository";
import { ApiError } from "../utils/apiError";
import { getPagination } from "../utils/pagination";
import { Role } from "@prisma/client";

export const workoutService = {
  create: async (input: {
    trainerId: string;
    memberId: string;
    name: string;
    description?: string;
    date: string;
    exercises?: { name: string; sets?: number; reps?: number; weight?: number; completed?: boolean }[];
  }) => {
    const trainer = await userRepository.findById(input.trainerId);
    if (!trainer || trainer.role !== Role.TRAINER) {
      throw new ApiError(400, "Trainer not found");
    }

    const member = await memberRepository.findById(input.memberId);
    if (!member) {
      throw new ApiError(404, "Member not found");
    }

    return workoutRepository.create({
      trainer: { connect: { id: input.trainerId } },
      member: { connect: { id: input.memberId } },
      name: input.name,
      description: input.description,
      date: new Date(input.date),
      exercises: input.exercises
        ? {
            create: input.exercises.map((exercise) => ({
              name: exercise.name,
              sets: exercise.sets,
              reps: exercise.reps,
              weight: exercise.weight,
              completed: exercise.completed ?? false
            }))
          }
        : undefined
    });
  },

  list: async (params: { page?: string; pageSize?: string; memberId?: string; trainerId?: string }) => {
    const pagination = getPagination(params.page, params.pageSize);
    const [items, total] = await Promise.all([
      workoutRepository.list({
        memberId: params.memberId,
        trainerId: params.trainerId,
        skip: pagination.skip,
        take: pagination.take
      }),
      workoutRepository.count({ memberId: params.memberId, trainerId: params.trainerId })
    ]);

    return {
      items,
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  },

  getById: async (id: string) => {
    const workout = await workoutRepository.findById(id);
    if (!workout) {
      throw new ApiError(404, "Workout not found");
    }
    return workout;
  },

  update: async (id: string, input: { name?: string; description?: string; date?: string; exercises?: { name: string; sets?: number; reps?: number; weight?: number; completed?: boolean }[] }) => {
    const workout = await workoutRepository.findById(id);
    if (!workout) {
      throw new ApiError(404, "Workout not found");
    }

    if (input.exercises) {
      await prisma.workoutExercise.deleteMany({ where: { workoutId: id } });
    }

    return workoutRepository.update(id, {
      name: input.name,
      description: input.description,
      date: input.date ? new Date(input.date) : undefined,
      exercises: input.exercises
        ? {
            create: input.exercises.map((exercise) => ({
              name: exercise.name,
              sets: exercise.sets,
              reps: exercise.reps,
              weight: exercise.weight,
              completed: exercise.completed ?? false
            }))
          }
        : undefined
    });
  },

  delete: async (id: string) => {
    await workoutRepository.delete(id);
  }
};
