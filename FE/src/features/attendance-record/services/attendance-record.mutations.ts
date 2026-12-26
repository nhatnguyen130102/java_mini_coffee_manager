import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AttendanceRecordPayload } from "../types";
import { attendanceRecordApi } from "./attendance-record.api";
import { attendanceRecordKeys } from "./attendance-record.queries";

export function useCreateAttendanceRecord() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: AttendanceRecordPayload) => attendanceRecordApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: attendanceRecordKeys.lists() });
        },
    });
}

export function useUpdateAttendanceRecord() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: AttendanceRecordPayload;
        }) => attendanceRecordApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: attendanceRecordKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: attendanceRecordKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteAttendanceRecord() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            attendanceRecordApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: attendanceRecordKeys.lists() });
            void queryClient.removeQueries({
                queryKey: attendanceRecordKeys.detail(variables.id),
            });
        },
    });
}
