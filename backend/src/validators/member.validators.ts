import { z } from "zod";
import { MembershipStatus } from "@prisma/client";
import { dateStringSchema } from "./date.validators";

export const createMemberSchema = z.object({
  body: z.object({
    userId: z.string().uuid(),
    membershipPlanId: z.string().uuid(),
    startDate: dateStringSchema,
    endDate: dateStringSchema,
    status: z.nativeEnum(MembershipStatus).optional()
  })
});

export const updateMemberSchema = z.object({
  body: z.object({
    membershipPlanId: z.string().uuid().optional(),
    startDate: dateStringSchema.optional(),
    endDate: dateStringSchema.optional(),
    status: z.nativeEnum(MembershipStatus).optional()
  })
});
