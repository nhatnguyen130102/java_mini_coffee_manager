export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface RoleFunctionPermission {
    id: number;
    code?: string | null;
    role?: EntityRef | null;
    sysFunction?: EntityRef | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface RoleFunctionPermissionPayload {
    role?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    sysFunction?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    active?: boolean;
}

export type RoleFunctionPermissionSearchField = "code";

export type RoleFunctionPermissionActiveFilter = "all" | "true" | "false";

export interface RoleFunctionPermissionQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
