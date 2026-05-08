import { MembershipStatus } from "@prisma/client";
import { memberRepository } from "../repositories/member.repository";
import { membershipPlanRepository } from "../repositories/membershipPlan.repository";
import { userRepository } from "../repositories/user.repository";
import { ApiError } from "../utils/apiError";
import { getPagination } from "../utils/pagination";

export const memberService = {
  create: async (input: {
    userId: string;
    membershipPlanId: string;
    startDate: string;
    endDate: string;
    status?: MembershipStatus;
  }) => {
    const user = await userRepository.findById(input.userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const plan = await membershipPlanRepository.findById(input.membershipPlanId);
    if (!plan) {
      throw new ApiError(404, "Membership plan not found");
    }

    return memberRepository.create({
      user: { connect: { id: input.userId } },
      membershipPlan: { connect: { id: input.membershipPlanId } },
      startDate: new Date(input.startDate),
      endDate: new Date(input.endDate),
      status: input.status ?? MembershipStatus.ACTIVE
    });
  },

  list: async (params: { page?: string; pageSize?: string; search?: string; status?: MembershipStatus; planId?: string }) => {
    const pagination = getPagination(params.page, params.pageSize);
    const [items, total] = await Promise.all([
      memberRepository.list({
        search: params.search,
        status: params.status,
        planId: params.planId,
        skip: pagination.skip,
        take: pagination.take
      }),
      memberRepository.count({ search: params.search, status: params.status, planId: params.planId })
    ]);

    return {
      items,
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  },

  getById: async (id: string) => {
    const member = await memberRepository.findById(id);
    if (!member) {
      throw new ApiError(404, "Member not found");
    }
    return member;
  },

  getByUserId: async (userId: string) => {
    const member = await memberRepository.findByUserId(userId);
    if (!member) {
      throw new ApiError(404, "Member profile not found");
    }
    return member;
  },

  update: async (id: string, input: { membershipPlanId?: string; startDate?: string; endDate?: string; status?: MembershipStatus }) => {
    if (input.membershipPlanId) {
      const plan = await membershipPlanRepository.findById(input.membershipPlanId);
      if (!plan) {
        throw new ApiError(404, "Membership plan not found");
      }
    }

    return memberRepository.update(id, {
      membershipPlan: input.membershipPlanId ? { connect: { id: input.membershipPlanId } } : undefined,
      startDate: input.startDate ? new Date(input.startDate) : undefined,
      endDate: input.endDate ? new Date(input.endDate) : undefined,
      status: input.status
    });
  },

  delete: async (id: string) => {
    await memberRepository.delete(id);
  }
};
