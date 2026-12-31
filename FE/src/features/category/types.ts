export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface Category {
    id: number;
    code?: string | null;
    name: string;
    description?: string | null;
    parent?: EntityRef | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface CategoryPayload {
    name: string;
    description?: string | null;
    parent?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    active?: boolean;
}

export type CategorySearchField = "name" | "description";

export type CategoryActiveFilter = "all" | "true" | "false";

export interface CategoryQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    description?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
