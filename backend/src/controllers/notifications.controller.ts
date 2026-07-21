import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { notificationService } from "../services/notification.service";
import { memberRepository } from "../repositories/member.repository";

export const getAdminNotifications = asyncHandler(async (_req: Request, res: Response) => {
  const alerts = await notificationService.getAdminAlerts();
  res.json({ alerts });
});

export const getClientNotifications = asyncHandler(async (req: Request, res: Response) => {
  const member = await memberRepository.findById(req.params.memberId);
  if (!member) {
    res.status(404).json({ message: "Member not found" });
    return;
  }
  if (member.userId !== req.user!.id) {
    res.status(403).json({ message: "Forbidden" });
    return;
  }
  const alerts = await notificationService.getClientAlerts(req.params.memberId);
  res.json({ alerts });
});
