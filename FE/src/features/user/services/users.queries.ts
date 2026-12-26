import { useQuery } from "@tanstack/react-query";
import type { UserQueryParams } from "../types";
import { usersApi } from "./user.api";

export const userKeys = {
    all: ["users"] as const,
    lists: () => [...userKeys.all, "list"] as const,
    list: (params: UserQueryParams) => [...userKeys.lists(), params] as const,
    details: () => [...userKeys.all, "detail"] as const,
    detail: (id: number) => [...userKeys.details(), id] as const,
};

export function useUsers(params: UserQueryParams) {
    return useQuery({
        queryKey: userKeys.list(params),
        queryFn: () => usersApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useUserDetail(id: number | null) {
    return useQuery({
        queryKey: userKeys.detail(id ?? 0),
        queryFn: () => usersApi.getById(id!),
        enabled: id !== null,
    });
}
