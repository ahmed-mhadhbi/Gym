import { z } from "zod";

const exerciseSchema = z.object({
  name: z.string().min(1),
  sets: z.coerce.number().int().positive().optional(),
  reps: z.coerce.number().int().positive().optional(),
  weight: z.coerce.number().positive().optional(),
  completed: z.boolean().optional()
});

export const createWorkoutSchema = z.object({
  body: z.object({
    trainerId: z.string().uuid(),
    memberId: z.string().uuid(),
    name: z.string().min(2),
    description: z.string().optional(),
    date: z.string(),
    exercises: z.array(exerciseSchema).optional()
  })
});

export const updateWorkoutSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    description: z.string().optional(),
    date: z.string().optional(),
    exercises: z.array(exerciseSchema).optional()
  })
});
