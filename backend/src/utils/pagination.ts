export interface PaginationParams {
  page: number;
  pageSize: number;
  skip: number;
  take: number;
}

export const getPagination = (pageParam?: string, pageSizeParam?: string): PaginationParams => {
  const page = Math.max(Number(pageParam ?? 1), 1);
  const pageSize = Math.min(Math.max(Number(pageSizeParam ?? 10), 1), 100);
  const skip = (page - 1) * pageSize;
  const take = pageSize;
  return { page, pageSize, skip, take };
};
