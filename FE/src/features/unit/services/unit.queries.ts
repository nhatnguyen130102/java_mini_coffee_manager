import { useQuery } from "@tanstack/react-query";
import type { UnitQueryParams } from "../types";
import { unitApi } from "./unit.api";

export const unitKeys = {
    all: ["units"] as const,
    lists: () => [...unitKeys.all, "list"] as const,
    list: (params: UnitQueryParams) =>
        [...unitKeys.lists(), params] as const,
    details: () => [...unitKeys.all, "detail"] as const,
    detail: (id: number) => [...unitKeys.details(), id] as const,
};

const DEFAULT_UNIT_QUERY: UnitQueryParams = { page: 1, pageSize: 100 };

export function useUnits(params: UnitQueryParams = DEFAULT_UNIT_QUERY) {
    return useQuery({
        queryKey: unitKeys.list(params),
        queryFn: () => unitApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useUnitDetail(id: number | null) {
    return useQuery({
        queryKey: unitKeys.detail(id ?? 0),
        queryFn: () => unitApi.getById(id!),
        enabled: id !== null,
    });
}
