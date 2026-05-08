import { membershipPlanRepository } from "../repositories/membershipPlan.repository";
import { ApiError } from "../utils/apiError";

export const membershipPlanService = {
  create: async (input: { name: string; price: number; durationDays: number }) => {
    const existing = await membershipPlanRepository.findByName(input.name);
    if (existing) {
      throw new ApiError(409, "Plan name already exists");
    }

    return membershipPlanRepository.create(input);
  },

  list: async () => membershipPlanRepository.list(),

  update: async (id: string, input: { name?: string; price?: number; durationDays?: number }) => {
    return membershipPlanRepository.update(id, input);
  },

  delete: async (id: string) => {
    await membershipPlanRepository.delete(id);
  }
};
