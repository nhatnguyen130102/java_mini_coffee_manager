export interface Position {
    id: number;
    code?: string | null;
    name: string;
    baseSalary?: number | null;
    description?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface PositionPayload {
    name: string;
    baseSalary?: number | null;
    description?: string | null;
    active?: boolean;
}

export type PositionSearchField = "name";

export type PositionActiveFilter = "all" | "true" | "false";

export interface PositionQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
