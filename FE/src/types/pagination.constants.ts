import type { PaginationMeta } from "./api.types";

export const DEFAULT_PAGINATION: PaginationMeta = {
    page: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    hasNext: false,
    hasPrevious: false,
};
