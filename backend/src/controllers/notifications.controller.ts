import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { notificationService } from "../services/notification.service";

export const getAdminNotifications = asyncHandler(async (_req: Request, res: Response) => {
  const alerts = await notificationService.getAdminAlerts();
  res.json({ alerts });
});

export const getClientNotifications = asyncHandler(async (req: Request, res: Response) => {
  const alerts = await notificationService.getClientAlerts(req.params.memberId);
  res.json({ alerts });
});
