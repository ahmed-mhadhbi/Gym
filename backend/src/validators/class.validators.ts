import { z } from "zod";

export const createClassSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    trainerId: z.string().uuid(),
    startTime: z.string(),
    capacity: z.coerce.number().int().positive()
  })
});

export const updateClassSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    trainerId: z.string().uuid().optional(),
    startTime: z.string().optional(),
    capacity: z.coerce.number().int().positive().optional()
  })
});
