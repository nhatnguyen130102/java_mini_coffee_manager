import { useQuery } from "@tanstack/react-query";
import type { RoleFunctionPermissionQueryParams } from "../types";
import { roleFunctionPermissionApi } from "./role-function-permission.api";

export const roleFunctionPermissionKeys = {
    all: ["role-function-permissions"] as const,
    lists: () => [...roleFunctionPermissionKeys.all, "list"] as const,
    list: (params: RoleFunctionPermissionQueryParams) =>
        [...roleFunctionPermissionKeys.lists(), params] as const,
    details: () => [...roleFunctionPermissionKeys.all, "detail"] as const,
    detail: (id: number) => [...roleFunctionPermissionKeys.details(), id] as const,
};

const DEFAULT_ROLE_FUNCTION_PERMISSION_QUERY: RoleFunctionPermissionQueryParams = { page: 1, pageSize: 100 };

export function useUkRoleFunctionPermission(params: RoleFunctionPermissionQueryParams = DEFAULT_ROLE_FUNCTION_PERMISSION_QUERY) {
    return useQuery({
        queryKey: roleFunctionPermissionKeys.list(params),
        queryFn: () => roleFunctionPermissionApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useRoleFunctionPermissionDetail(id: number | null) {
    return useQuery({
        queryKey: roleFunctionPermissionKeys.detail(id ?? 0),
        queryFn: () => roleFunctionPermissionApi.getById(id!),
        enabled: id !== null,
    });
}
