import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { workoutService } from "../services/workout.service";
import { Role } from "@prisma/client";
import { memberRepository } from "../repositories/member.repository";

export const createWorkout = asyncHandler(async (req: Request, res: Response) => {
  const payload = req.user?.role === Role.TRAINER ? { ...req.body, trainerId: req.user.id } : req.body;
  if (!payload.trainerId) {
    res.status(400).json({ message: "Trainer is required" });
    return;
  }
  const workout = await workoutService.create(payload);
  res.status(201).json(workout);
});

export const listWorkouts = asyncHandler(async (req: Request, res: Response) => {
  let memberId = req.query.memberId as string | undefined;
  let trainerId = req.query.trainerId as string | undefined;

  if (req.user?.role === Role.CLIENT) {
    const member = await memberRepository.findByUserId(req.user.id);
    if (!member) {
      res.status(404).json({ message: "Member profile not found" });
      return;
    }
    memberId = member.id;
  }

  if (req.user?.role === Role.TRAINER) trainerId = req.user.id;

  const result = await workoutService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    memberId,
    trainerId
  });
  res.json(result);
});

export const getWorkout = asyncHandler(async (req: Request, res: Response) => {
  const workout = await workoutService.getById(req.params.id);
  if (req.user?.role === Role.CLIENT) {
    const member = await memberRepository.findByUserId(req.user.id);
    if (!member) {
      res.status(404).json({ message: "Member profile not found" });
      return;
    }
    if (workout.memberId !== member.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
  }
  if (req.user?.role === Role.TRAINER && workout.trainerId !== req.user.id) {
    res.status(403).json({ message: "Forbidden" });
    return;
  }
  res.json(workout);
});

export const updateWorkout = asyncHandler(async (req: Request, res: Response) => {
  if (req.user?.role === Role.TRAINER) {
    const existing = await workoutService.getById(req.params.id);
    if (existing.trainerId !== req.user.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
  }
  const workout = await workoutService.update(req.params.id, req.body);
  res.json(workout);
});

export const deleteWorkout = asyncHandler(async (req: Request, res: Response) => {
  if (req.user?.role === Role.TRAINER) {
    const existing = await workoutService.getById(req.params.id);
    if (existing.trainerId !== req.user.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
  }
  await workoutService.delete(req.params.id);
  res.status(204).send();
});
