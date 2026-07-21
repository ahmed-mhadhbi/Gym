import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/apiError";
import multer from "multer";
import { Prisma } from "@prisma/client";

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      message: err.message,
      details: err.details ?? null
    });
  }

  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      message: err.code === "LIMIT_FILE_SIZE" ? "Image must be smaller than 5 MB" : err.message
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2025") return res.status(404).json({ message: "Resource not found" });
    if (err.code === "P2002") return res.status(409).json({ message: "A record with those details already exists" });
    if (err.code === "P2003") return res.status(409).json({ message: "This record is still in use and cannot be changed" });
  }

  if (err instanceof Prisma.PrismaClientInitializationError) {
    return res.status(503).json({ message: "The database is temporarily unavailable" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
};
