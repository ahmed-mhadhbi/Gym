import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { crowdService } from "../services/crowd.service";
import { plannedVisitService } from "../services/plannedVisit.service";

export const getMemberCrowdNow = asyncHandler(async (_req: Request, res: Response) => {
  res.json(await crowdService.getNow());
});

export const getMemberCrowdToday = asyncHandler(async (_req: Request, res: Response) => {
  res.json(await crowdService.getToday());
});

export const getMemberCrowdWeek = asyncHandler(async (_req: Request, res: Response) => {
  res.json(await crowdService.getWeek());
});

export const listMemberPlannedVisits = asyncHandler(async (req: Request, res: Response) => {
  res.json(await plannedVisitService.listForUser(req.user!.id));
});

export const createMemberPlannedVisit = asyncHandler(async (req: Request, res: Response) => {
  const data = await plannedVisitService.createForUser(req.user!.id, req.body);
  res.status(201).json(data);
});

export const cancelMemberPlannedVisit = asyncHandler(async (req: Request, res: Response) => {
  const data = await plannedVisitService.cancelForUser(req.user!.id, req.params.id);
  res.json(data);
});

export const getAdminSmartDashboard = asyncHandler(async (_req: Request, res: Response) => {
  res.json(await crowdService.buildAdminSmartDashboard());
});

export const getAdminCrowdPlannedVisits = asyncHandler(async (_req: Request, res: Response) => {
  res.json({ items: await crowdService.getAdminPlannedVisits() });
});
