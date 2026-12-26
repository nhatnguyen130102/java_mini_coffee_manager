import { useQuery } from "@tanstack/react-query";
import { rolesApi } from "./roles.api";

export const roleKeys = {
    all: ["roles"] as const,
    lists: () => [...roleKeys.all, "list"] as const,
};

export function useRoles() {
    return useQuery({
        queryKey: roleKeys.lists(),
        queryFn: rolesApi.getAll,
        staleTime: 5 * 60 * 1000,
    });
}