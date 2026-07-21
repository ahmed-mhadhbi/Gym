import { z } from "zod";

export const createBookingSchema = z.object({
  body: z.object({
    classId: z.string().uuid(),
    memberId: z.string().uuid().optional()
  })
});
