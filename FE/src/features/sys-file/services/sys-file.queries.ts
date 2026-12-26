import { useQuery } from "@tanstack/react-query";
import type { SysFileQueryParams } from "../types";
import { sysFileApi } from "./sys-file.api";

export const sysFileKeys = {
    all: ["sys-files"] as const,
    lists: () => [...sysFileKeys.all, "list"] as const,
    list: (params: SysFileQueryParams) =>
        [...sysFileKeys.lists(), params] as const,
    details: () => [...sysFileKeys.all, "detail"] as const,
    detail: (id: number) => [...sysFileKeys.details(), id] as const,
};

export function useIdxSysFileName(params: SysFileQueryParams) {
    return useQuery({
        queryKey: sysFileKeys.list(params),
        queryFn: () => sysFileApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useSysFileDetail(id: number | null) {
    return useQuery({
        queryKey: sysFileKeys.detail(id ?? 0),
        queryFn: () => sysFileApi.getById(id!),
        enabled: id !== null,
    });
}
