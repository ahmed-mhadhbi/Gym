import { z } from "zod";
import { PaymentMethod } from "@prisma/client";

export const createPaymentSchema = z.object({
  body: z.object({
    memberId: z.string().uuid(),
    amount: z.coerce.number().positive(),
    paymentDate: z.string(),
    paymentMethod: z.nativeEnum(PaymentMethod)
  })
});

export const updatePaymentSchema = z.object({
  body: z.object({
    amount: z.coerce.number().positive().optional(),
    paymentDate: z.string().optional(),
    paymentMethod: z.nativeEnum(PaymentMethod).optional()
  })
});
