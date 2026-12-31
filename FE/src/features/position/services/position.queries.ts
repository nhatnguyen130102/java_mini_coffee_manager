import { useQuery } from "@tanstack/react-query";
import type { PositionQueryParams } from "../types";
import { positionApi } from "./position.api";

export const positionKeys = {
    all: ["positions"] as const,
    lists: () => [...positionKeys.all, "list"] as const,
    list: (params: PositionQueryParams) =>
        [...positionKeys.lists(), params] as const,
    details: () => [...positionKeys.all, "detail"] as const,
    detail: (id: number) => [...positionKeys.details(), id] as const,
};

const DEFAULT_POSITION_QUERY: PositionQueryParams = { page: 1, pageSize: 100 };

export function usePositions(params: PositionQueryParams = DEFAULT_POSITION_QUERY) {
    return useQuery({
        queryKey: positionKeys.list(params),
        queryFn: () => positionApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function usePositionDetail(id: number | null) {
    return useQuery({
        queryKey: positionKeys.detail(id ?? 0),
        queryFn: () => positionApi.getById(id!),
        enabled: id !== null,
    });
}
