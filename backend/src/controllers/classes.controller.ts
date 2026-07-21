import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { classService } from "../services/class.service";
import { Role } from "@prisma/client";

export const createClass = asyncHandler(async (req: Request, res: Response) => {
  const payload = req.user?.role === Role.TRAINER ? { ...req.body, trainerId: req.user.id } : req.body;
  if (!payload.trainerId) {
    res.status(400).json({ message: "Trainer is required" });
    return;
  }
  const gymClass = await classService.create(payload);
  res.status(201).json(gymClass);
});

export const listClasses = asyncHandler(async (req: Request, res: Response) => {
  const trainerId = req.user?.role === Role.TRAINER ? req.user.id : (req.query.trainerId as string | undefined);
  const result = await classService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    trainerId
  });
  res.json(result);
});

export const getClass = asyncHandler(async (req: Request, res: Response) => {
  const gymClass = await classService.getById(req.params.id);
  res.json(gymClass);
});

export const updateClass = asyncHandler(async (req: Request, res: Response) => {
  if (req.user?.role === Role.TRAINER) {
    const existing = await classService.getById(req.params.id);
    if (existing.trainerId !== req.user.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
  }
  const payload = req.user?.role === Role.TRAINER ? { ...req.body, trainerId: req.user.id } : req.body;
  const gymClass = await classService.update(req.params.id, payload);
  res.json(gymClass);
});

export const deleteClass = asyncHandler(async (req: Request, res: Response) => {
  await classService.delete(req.params.id);
  res.status(204).send();
});
