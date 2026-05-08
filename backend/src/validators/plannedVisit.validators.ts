import { z } from "zod";

export const createPlannedVisitSchema = z.object({
  body: z.object({
    plannedStartTime: z.string().datetime().or(z.string().min(1)),
    plannedEndTime: z.string().datetime().or(z.string().min(1)).optional()
  })
});

export const cancelPlannedVisitSchema = z.object({
  params: z.object({
    id: z.string().uuid()
  })
});
