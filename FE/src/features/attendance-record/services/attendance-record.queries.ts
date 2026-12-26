import { useQuery } from "@tanstack/react-query";
import type { AttendanceRecordQueryParams } from "../types";
import { attendanceRecordApi } from "./attendance-record.api";

export const attendanceRecordKeys = {
    all: ["attendance-records"] as const,
    lists: () => [...attendanceRecordKeys.all, "list"] as const,
    list: (params: AttendanceRecordQueryParams) =>
        [...attendanceRecordKeys.lists(), params] as const,
    details: () => [...attendanceRecordKeys.all, "detail"] as const,
    detail: (id: number) => [...attendanceRecordKeys.details(), id] as const,
};

export function useAttendanceRecords(params: AttendanceRecordQueryParams) {
    return useQuery({
        queryKey: attendanceRecordKeys.list(params),
        queryFn: () => attendanceRecordApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useAttendanceRecordDetail(id: number | null) {
    return useQuery({
        queryKey: attendanceRecordKeys.detail(id ?? 0),
        queryFn: () => attendanceRecordApi.getById(id!),
        enabled: id !== null,
    });
}
