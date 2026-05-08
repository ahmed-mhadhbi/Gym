import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { classService } from "../services/class.service";

export const createClass = asyncHandler(async (req: Request, res: Response) => {
  const gymClass = await classService.create(req.body);
  res.status(201).json(gymClass);
});

export const listClasses = asyncHandler(async (req: Request, res: Response) => {
  const result = await classService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    trainerId: req.query.trainerId as string | undefined
  });
  res.json(result);
});

export const getClass = asyncHandler(async (req: Request, res: Response) => {
  const gymClass = await classService.getById(req.params.id);
  res.json(gymClass);
});

export const updateClass = asyncHandler(async (req: Request, res: Response) => {
  const gymClass = await classService.update(req.params.id, req.body);
  res.json(gymClass);
});

export const deleteClass = asyncHandler(async (req: Request, res: Response) => {
  await classService.delete(req.params.id);
  res.status(204).send();
});
