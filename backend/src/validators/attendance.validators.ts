import { z } from "zod";
import { AttendanceMethod } from "@prisma/client";
import { dateStringSchema } from "./date.validators";

export const createAttendanceSchema = z.object({
  body: z.object({
    memberId: z.string().uuid(),
    date: dateStringSchema,
    checkInTime: dateStringSchema,
    method: z.nativeEnum(AttendanceMethod).optional()
  })
});

export const qrCheckInSchema = z.object({
  body: z.object({
    token: z.string().min(1)
  })
});
