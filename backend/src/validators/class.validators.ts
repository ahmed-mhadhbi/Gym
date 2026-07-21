import { z } from "zod";
import { dateStringSchema } from "./date.validators";

export const createClassSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    trainerId: z.string().uuid().optional(),
    startTime: dateStringSchema,
    capacity: z.coerce.number().int().positive()
  })
});

export const updateClassSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    trainerId: z.string().uuid().optional(),
    startTime: dateStringSchema.optional(),
    capacity: z.coerce.number().int().positive().optional()
  })
});
