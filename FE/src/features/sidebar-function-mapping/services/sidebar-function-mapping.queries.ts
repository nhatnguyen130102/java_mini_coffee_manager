import { useQuery } from "@tanstack/react-query";
import type { SidebarFunctionMappingQueryParams } from "../types";
import { sidebarFunctionMappingApi } from "./sidebar-function-mapping.api";

export const sidebarFunctionMappingKeys = {
    all: ["sidebar-function-mappings"] as const,
    lists: () => [...sidebarFunctionMappingKeys.all, "list"] as const,
    list: (params: SidebarFunctionMappingQueryParams) =>
        [...sidebarFunctionMappingKeys.lists(), params] as const,
    details: () => [...sidebarFunctionMappingKeys.all, "detail"] as const,
    detail: (id: number) => [...sidebarFunctionMappingKeys.details(), id] as const,
};

const DEFAULT_SIDEBAR_FUNCTION_MAPPING_QUERY: SidebarFunctionMappingQueryParams = { page: 1, pageSize: 100 };

export function useSidebarFunctionMappings(params: SidebarFunctionMappingQueryParams = DEFAULT_SIDEBAR_FUNCTION_MAPPING_QUERY) {
    return useQuery({
        queryKey: sidebarFunctionMappingKeys.list(params),
        queryFn: () => sidebarFunctionMappingApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useSidebarFunctionMappingDetail(id: number | null) {
    return useQuery({
        queryKey: sidebarFunctionMappingKeys.detail(id ?? 0),
        queryFn: () => sidebarFunctionMappingApi.getById(id!),
        enabled: id !== null,
    });
}
