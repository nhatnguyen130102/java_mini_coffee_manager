import { keepPreviousData, useQuery } from "@tanstack/react-query";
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

export function useRoles(params?: RoleQueryParams) {
    return useQuery({
        queryKey: roleKeys.list(params),
        queryFn: () => roleApi.getAll(params),
        placeholderData: keepPreviousData,
        staleTime: 60 * 1000,
    });
}

export function useRoleDetail(id: number | null) {
    return useQuery({
        queryKey: roleKeys.detail(id ?? 0),
        queryFn: () => roleApi.getById(id!),
        enabled: id !== null,
    });
}
