import { useQuery } from "@tanstack/react-query";
import type { WorkShiftQueryParams } from "../types";
import { workShiftApi } from "./work-shift.api";

export const workShiftKeys = {
    all: ["work-shifts"] as const,
    lists: () => [...workShiftKeys.all, "list"] as const,
    list: (params: WorkShiftQueryParams) =>
        [...workShiftKeys.lists(), params] as const,
    details: () => [...workShiftKeys.all, "detail"] as const,
    detail: (id: number) => [...workShiftKeys.details(), id] as const,
};

const DEFAULT_WORK_SHIFT_QUERY: WorkShiftQueryParams = { page: 1, pageSize: 100 };

export function useWorkShifts(params: WorkShiftQueryParams = DEFAULT_WORK_SHIFT_QUERY) {
    return useQuery({
        queryKey: workShiftKeys.list(params),
        queryFn: () => workShiftApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useWorkShiftDetail(id: number | null) {
    return useQuery({
        queryKey: workShiftKeys.detail(id ?? 0),
        queryFn: () => workShiftApi.getById(id!),
        enabled: id !== null,
    });
}
