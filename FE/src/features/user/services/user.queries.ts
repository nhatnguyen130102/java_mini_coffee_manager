import { useQuery } from "@tanstack/react-query";
import type { UserQueryParams } from "../types";
import { userApi } from "./user.api";

export const userKeys = {
    all: ["users"] as const,
    lists: () => [...userKeys.all, "list"] as const,
    list: (params: UserQueryParams) =>
        [...userKeys.lists(), params] as const,
    details: () => [...userKeys.all, "detail"] as const,
    detail: (id: number) => [...userKeys.details(), id] as const,
};

const DEFAULT_USER_QUERY: UserQueryParams = { page: 1, pageSize: 100 };

export function useUsers(params: UserQueryParams = DEFAULT_USER_QUERY) {
    return useQuery({
        queryKey: userKeys.list(params),
        queryFn: () => userApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useUserDetail(id: number | null) {
    return useQuery({
        queryKey: userKeys.detail(id ?? 0),
        queryFn: () => userApi.getById(id!),
        enabled: id !== null,
    });
}
