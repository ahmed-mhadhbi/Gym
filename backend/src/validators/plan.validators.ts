import { z } from "zod";

export const createPlanSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    price: z.coerce.number().positive(),
    durationDays: z.coerce.number().int().positive()
  })
});

export const updatePlanSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    price: z.coerce.number().positive().optional(),
    durationDays: z.coerce.number().int().positive().optional()
  })
});
