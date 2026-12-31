import { useQuery } from "@tanstack/react-query";
import type { RoleQueryParams } from "../types";
import { roleApi } from "./role.api";

export const roleKeys = {
    all: ["roles"] as const,
    lists: () => [...roleKeys.all, "list"] as const,
    list: (params: RoleQueryParams) =>
        [...roleKeys.lists(), params] as const,
    details: () => [...roleKeys.all, "detail"] as const,
    detail: (id: number) => [...roleKeys.details(), id] as const,
};

const DEFAULT_ROLE_QUERY: RoleQueryParams = { page: 1, pageSize: 100 };

export function useRoles(params: RoleQueryParams = DEFAULT_ROLE_QUERY) {
    return useQuery({
        queryKey: roleKeys.list(params),
        queryFn: () => roleApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useRoleDetail(id: number | null) {
    return useQuery({
        queryKey: roleKeys.detail(id ?? 0),
        queryFn: () => roleApi.getById(id!),
        enabled: id !== null,
    });
}
