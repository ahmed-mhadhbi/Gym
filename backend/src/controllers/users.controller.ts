import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { userService } from "../services/user.service";
import { Role } from "@prisma/client";
import { env } from "../config/env";
import path from "path";

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.create(req.body);
  res.status(201).json(user);
});

export const listUsers = asyncHandler(async (req: Request, res: Response) => {
  const result = await userService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    search: req.query.search as string,
    role: req.query.role as Role | undefined
  });
  res.json(result);
});

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.update(req.params.id, req.body);
  res.json(user);
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  await userService.delete(req.params.id);
  res.status(204).send();
});

export const uploadAvatar = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ message: "File is required" });
    return;
  }

  const publicUrl = `${env.appBaseUrl}/${env.uploadDir}/${path.basename(req.file.path)}`;
  const user = await userService.update(req.params.id, { profileImageUrl: publicUrl });
  res.json(user);
});
