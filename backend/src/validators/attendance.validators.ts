import { z } from "zod";
import { AttendanceMethod } from "@prisma/client";

export const createAttendanceSchema = z.object({
  body: z.object({
    memberId: z.string().uuid(),
    date: z.string(),
    checkInTime: z.string(),
    method: z.nativeEnum(AttendanceMethod).optional()
  })
});

export const qrCheckInSchema = z.object({
  body: z.object({
    token: z.string().min(1)
  })
});
