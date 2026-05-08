import { z } from "zod";
import { MembershipStatus } from "@prisma/client";

export const createMemberSchema = z.object({
  body: z.object({
    userId: z.string().uuid(),
    membershipPlanId: z.string().uuid(),
    startDate: z.string(),
    endDate: z.string(),
    status: z.nativeEnum(MembershipStatus).optional()
  })
});

export const updateMemberSchema = z.object({
  body: z.object({
    membershipPlanId: z.string().uuid().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    status: z.nativeEnum(MembershipStatus).optional()
  })
});
