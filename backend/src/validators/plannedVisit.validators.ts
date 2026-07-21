import { z } from "zod";
import { dateStringSchema } from "./date.validators";

export const createPlannedVisitSchema = z.object({
  body: z.object({
    plannedStartTime: dateStringSchema,
    plannedEndTime: dateStringSchema.optional()
  })
});

export const cancelPlannedVisitSchema = z.object({
  params: z.object({
    id: z.string().uuid()
  })
});
