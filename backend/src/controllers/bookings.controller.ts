import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { bookingService } from "../services/booking.service";
import { Role } from "@prisma/client";
import { memberRepository } from "../repositories/member.repository";

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  let payload = req.body;

  if (req.user?.role === Role.CLIENT) {
    const member = await memberRepository.findByUserId(req.user.id);
    if (!member) {
      res.status(400).json({ message: "Member profile not found" });
      return;
    }
    payload = { ...req.body, memberId: member.id };
  }

  if (!payload.memberId) {
    res.status(400).json({ message: "Member is required" });
    return;
  }

  const booking = await bookingService.create(payload);
  res.status(201).json(booking);
});

export const listBookings = asyncHandler(async (req: Request, res: Response) => {
  let memberId = req.query.memberId as string | undefined;

  if (req.user?.role === Role.CLIENT) {
    const member = await memberRepository.findByUserId(req.user.id);
    if (!member) {
      res.status(404).json({ message: "Member profile not found" });
      return;
    }
    memberId = member.id;
  }

  const result = await bookingService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    memberId,
    classId: req.query.classId as string | undefined
  });
  res.json(result);
});

export const cancelBooking = asyncHandler(async (req: Request, res: Response) => {
  if (req.user?.role === Role.CLIENT) {
    const booking = await bookingService.getById(req.params.id);
    if (booking.member.userId !== req.user.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
  }
  await bookingService.cancel(req.params.id);
  res.status(204).send();
});
