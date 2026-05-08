import { z } from "zod";

export const paginationSchema = z.object({
  query: z.object({
    page: z.string().optional(),
    pageSize: z.string().optional()
  })
});
