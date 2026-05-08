import { Request, Response, NextFunction } from "express";
import { Role } from "@prisma/client";
import { ApiError } from "../utils/apiError";

export const requireSelfOrAdmin = (req: Request, _res: Response, next: NextFunction) => {
  if (!req.user) {
    throw new ApiError(401, "Unauthorized");
  }

  if (req.user.role === Role.ADMIN || req.user.id === req.params.id) {
    next();
    return;
  }

  throw new ApiError(403, "Forbidden");
};
