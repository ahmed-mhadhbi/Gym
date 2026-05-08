import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { memberService } from "../services/member.service";
import { MembershipStatus } from "@prisma/client";
import { generateCheckInToken } from "../utils/checkin";
import { generateQrDataUrl } from "../utils/qr";
import { Parser } from "@json2csv/plainjs";

export const createMember = asyncHandler(async (req: Request, res: Response) => {
  const member = await memberService.create(req.body);
  res.status(201).json(member);
});

export const listMembers = asyncHandler(async (req: Request, res: Response) => {
  const result = await memberService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    search: req.query.search as string,
    status: req.query.status as MembershipStatus | undefined,
    planId: req.query.planId as string | undefined
  });
  res.json(result);
});

export const getMember = asyncHandler(async (req: Request, res: Response) => {
  const member = await memberService.getById(req.params.id);
  res.json(member);
});

export const getMemberByUser = asyncHandler(async (req: Request, res: Response) => {
  if (req.user?.role === "CLIENT" && req.user.id !== req.params.userId) {
    res.status(403).json({ message: "Forbidden" });
    return;
  }
  const member = await memberService.getByUserId(req.params.userId);
  res.json(member);
});

export const updateMember = asyncHandler(async (req: Request, res: Response) => {
  const member = await memberService.update(req.params.id, req.body);
  res.json(member);
});

export const deleteMember = asyncHandler(async (req: Request, res: Response) => {
  await memberService.delete(req.params.id);
  res.status(204).send();
});

export const getMemberQr = asyncHandler(async (req: Request, res: Response) => {
  const token = generateCheckInToken(req.params.id);
  const dataUrl = await generateQrDataUrl(token);
  res.json({ token, qrCode: dataUrl });
});

export const exportMembers = asyncHandler(async (_req: Request, res: Response) => {
  const result = await memberService.list({ page: "1", pageSize: "2000" });
  const parser = new Parser({ fields: ["id", "userId", "membershipPlanId", "startDate", "endDate", "status"] });
  const csv = parser.parse(result.items.map((member) => ({
    id: member.id,
    userId: member.userId,
    membershipPlanId: member.membershipPlanId,
    startDate: member.startDate,
    endDate: member.endDate,
    status: member.status
  })));

  res.header("Content-Type", "text/csv");
  res.attachment("members.csv");
  res.send(csv);
});
