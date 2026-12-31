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
    permissions?: PermissionMap;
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
    sortBy?: string;
    sortDir?: "asc" | "desc";
}

export const ACTIONS = [
    "view",
    "create",
    "update",
    "delete",
] as const;

export type PermissionAction = (typeof ACTIONS)[number];

export type PermissionMap = Record<
    string,
    Partial<Record<PermissionAction | "*", boolean>>
>;

export interface SidebarItem {
    code: string;
    name: string;
    path?: string;
    children?: SidebarItem[];
}

export interface FunctionMapping {
    sidebarCode: string;
    action: PermissionAction;
    functionIds: number[];
}

export const ACTION_LABELS: Record<
    PermissionAction,
    string
> = {
    view: "Xem",
    create: "Thêm",
    update: "Sửa",
    delete: "Xóa",
};