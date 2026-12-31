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

const DEFAULT_SYS_FUNCTION_QUERY: SysFunctionQueryParams = { page: 1, pageSize: 100 };

export function useIdxSysFunctionModule(params: SysFunctionQueryParams = DEFAULT_SYS_FUNCTION_QUERY) {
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
