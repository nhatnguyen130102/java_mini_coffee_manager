import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { WorkShiftPayload } from "../types";
import { workShiftApi } from "./work-shift.api";
import { workShiftKeys } from "./work-shift.queries";

export function useCreateWorkShift() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: WorkShiftPayload) => workShiftApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: workShiftKeys.lists() });
        },
    });
}

export function useUpdateWorkShift() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: WorkShiftPayload;
        }) => workShiftApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: workShiftKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: workShiftKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteWorkShift() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            workShiftApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: workShiftKeys.lists() });
            void queryClient.removeQueries({
                queryKey: workShiftKeys.detail(variables.id),
            });
        },
    });
}
