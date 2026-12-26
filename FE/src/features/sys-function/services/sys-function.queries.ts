import { useQuery } from "@tanstack/react-query";
import type { SysFunctionQueryParams } from "../types";
import { sysFunctionApi } from "./sys-function.api";

export const sysFunctionKeys = {
    all: ["sys-functions"] as const,
    lists: () => [...sysFunctionKeys.all, "list"] as const,
    list: (params: SysFunctionQueryParams) =>
        [...sysFunctionKeys.lists(), params] as const,
    details: () => [...sysFunctionKeys.all, "detail"] as const,
    detail: (id: number) => [...sysFunctionKeys.details(), id] as const,
};

export function useIdxSysFunctionModule(params: SysFunctionQueryParams) {
    return useQuery({
        queryKey: sysFunctionKeys.list(params),
        queryFn: () => sysFunctionApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useSysFunctionDetail(id: number | null) {
    return useQuery({
        queryKey: sysFunctionKeys.detail(id ?? 0),
        queryFn: () => sysFunctionApi.getById(id!),
        enabled: id !== null,
    });
}
