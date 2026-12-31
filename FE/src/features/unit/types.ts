export interface Unit {
    id: number;
    code?: string | null;
    name: string;
    symbol: string;
    description?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface UnitPayload {
    name: string;
    symbol: string;
    description?: string | null;
    active?: boolean;
}

export type UnitSearchField = "name" | "symbol" | "description";

export type UnitActiveFilter = "all" | "true" | "false";

export interface UnitQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    symbol?: string;
    description?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
