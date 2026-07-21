import { z } from "zod";
import { dateStringSchema } from "./date.validators";

const exerciseSchema = z.object({
  name: z.string().min(1),
  sets: z.coerce.number().int().positive().optional(),
  reps: z.coerce.number().int().positive().optional(),
  weight: z.coerce.number().positive().optional(),
  completed: z.boolean().optional()
});

export const createWorkoutSchema = z.object({
  body: z.object({
    trainerId: z.string().uuid().optional(),
    memberId: z.string().uuid(),
    name: z.string().min(2),
    description: z.string().optional(),
    date: dateStringSchema,
    exercises: z.array(exerciseSchema).optional()
  })
});

export const updateWorkoutSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    description: z.string().optional(),
    date: dateStringSchema.optional(),
    exercises: z.array(exerciseSchema).optional()
  })
});
