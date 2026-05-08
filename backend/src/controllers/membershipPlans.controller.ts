import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { membershipPlanService } from "../services/membershipPlan.service";

export const createPlan = asyncHandler(async (req: Request, res: Response) => {
  const plan = await membershipPlanService.create(req.body);
  res.status(201).json(plan);
});

export const listPlans = asyncHandler(async (_req: Request, res: Response) => {
  const plans = await membershipPlanService.list();
  res.json(plans);
});

export const updatePlan = asyncHandler(async (req: Request, res: Response) => {
  const plan = await membershipPlanService.update(req.params.id, req.body);
  res.json(plan);
});

export const deletePlan = asyncHandler(async (req: Request, res: Response) => {
  await membershipPlanService.delete(req.params.id);
  res.status(204).send();
});
