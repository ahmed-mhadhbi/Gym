import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
import { ApiError } from "../utils/apiError";

export const validate = (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => {
  const result = schema.safeParse({
    body: req.body,
    query: req.query,
    params: req.params
  });

  if (!result.success) {
    throw new ApiError(400, "Validation error", result.error.flatten());
  }

  const parsed = result.data as {
    body?: Request["body"];
    query?: Request["query"];
    params?: Request["params"];
  };
  if (parsed.body !== undefined) req.body = parsed.body;
  if (parsed.query !== undefined) req.query = parsed.query;
  if (parsed.params !== undefined) req.params = parsed.params;

  next();
};
