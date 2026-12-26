export interface Role {
    id: number;
    code?: string | null;
    name: string;
    description?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface RolePayload {
    name: string;
    description?: string | null;
    active?: boolean;
}

export type RoleSearchField = "name" | "description";

export type RoleActiveFilter = "all" | "true" | "false";

export interface RoleQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    description?: string;
}
