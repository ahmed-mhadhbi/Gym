import { paymentRepository } from "../repositories/payment.repository";
import { memberRepository } from "../repositories/member.repository";
import { ApiError } from "../utils/apiError";
import { getPagination } from "../utils/pagination";
import { PaymentMethod } from "@prisma/client";

export const paymentService = {
  create: async (input: { memberId: string; amount: number; paymentDate: string; paymentMethod: PaymentMethod }) => {
    const member = await memberRepository.findById(input.memberId);
    if (!member) {
      throw new ApiError(404, "Member not found");
    }

    return paymentRepository.create({
      member: { connect: { id: input.memberId } },
      amount: input.amount,
      paymentDate: new Date(input.paymentDate),
      paymentMethod: input.paymentMethod
    });
  },

  list: async (params: { page?: string; pageSize?: string; memberId?: string }) => {
    const pagination = getPagination(params.page, params.pageSize);
    const [items, total] = await Promise.all([
      paymentRepository.list({
        memberId: params.memberId,
        skip: pagination.skip,
        take: pagination.take
      }),
      paymentRepository.count({ memberId: params.memberId })
    ]);

    return {
      items,
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  },

  update: async (id: string, input: { amount?: number; paymentDate?: string; paymentMethod?: PaymentMethod }) => {
    return paymentRepository.update(id, {
      amount: input.amount,
      paymentDate: input.paymentDate ? new Date(input.paymentDate) : undefined,
      paymentMethod: input.paymentMethod
    });
  },

  delete: async (id: string) => {
    await paymentRepository.delete(id);
  }
};
