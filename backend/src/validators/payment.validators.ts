import { z } from "zod";
import { PaymentMethod } from "@prisma/client";
import { dateStringSchema } from "./date.validators";

export const createPaymentSchema = z.object({
  body: z.object({
    memberId: z.string().uuid(),
    amount: z.coerce.number().positive(),
    paymentDate: dateStringSchema,
    paymentMethod: z.nativeEnum(PaymentMethod)
  })
});

export const updatePaymentSchema = z.object({
  body: z.object({
    amount: z.coerce.number().positive().optional(),
    paymentDate: dateStringSchema.optional(),
    paymentMethod: z.nativeEnum(PaymentMethod).optional()
  })
});
