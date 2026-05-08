import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { workoutService } from "../services/workout.service";
import { Role } from "@prisma/client";
import { memberRepository } from "../repositories/member.repository";

export const createWorkout = asyncHandler(async (req: Request, res: Response) => {
  const workout = await workoutService.create(req.body);
  res.status(201).json(workout);
});

export const listWorkouts = asyncHandler(async (req: Request, res: Response) => {
  let memberId = req.query.memberId as string | undefined;

  if (req.user?.role === Role.CLIENT) {
    const member = await memberRepository.findByUserId(req.user.id);
    memberId = member?.id;
  }

  const result = await workoutService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    memberId,
    trainerId: req.query.trainerId as string | undefined
  });
  res.json(result);
});

export const getWorkout = asyncHandler(async (req: Request, res: Response) => {
  const workout = await workoutService.getById(req.params.id);
  if (req.user?.role === Role.CLIENT) {
    const member = await memberRepository.findByUserId(req.user.id);
    if (member && workout.memberId !== member.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
  }
  res.json(workout);
});

export const updateWorkout = asyncHandler(async (req: Request, res: Response) => {
  const workout = await workoutService.update(req.params.id, req.body);
  res.json(workout);
});

export const deleteWorkout = asyncHandler(async (req: Request, res: Response) => {
  await workoutService.delete(req.params.id);
  res.status(204).send();
});
