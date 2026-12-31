export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface SidebarFunctionMapping {
    id: number;
    code?: string | null;
    sidebarCode: string;
    action: string;
    sysFunction?: EntityRef | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface SidebarFunctionMappingPayload {
    sidebarCode: string;
    action: string;
    sysFunction?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    active?: boolean;
}

export type SidebarFunctionMappingSearchField = "sidebarCode" | "action";

export type SidebarFunctionMappingActiveFilter = "all" | "true" | "false";

export interface SidebarFunctionMappingQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    sidebarCode?: string;
    action?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
