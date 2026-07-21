import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { attendanceService } from "../services/attendance.service";
import { Role } from "@prisma/client";
import { memberRepository } from "../repositories/member.repository";

export const createAttendance = asyncHandler(async (req: Request, res: Response) => {
  const attendance = await attendanceService.create(req.body);
  res.status(201).json(attendance);
});

export const qrCheckIn = asyncHandler(async (req: Request, res: Response) => {
  const attendance = await attendanceService.qrCheckIn(req.body.token);
  res.status(201).json(attendance);
});

export const listAttendance = asyncHandler(async (req: Request, res: Response) => {
  let memberId = req.query.memberId as string | undefined;

  if (req.user?.role === Role.CLIENT) {
    const member = await memberRepository.findByUserId(req.user.id);
    if (!member) {
      res.status(404).json({ message: "Member profile not found" });
      return;
    }
    memberId = member.id;
  }

  const result = await attendanceService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    memberId
  });
  res.json(result);
});

export const deleteAttendance = asyncHandler(async (req: Request, res: Response) => {
  await attendanceService.delete(req.params.id);
  res.status(204).send();
});
