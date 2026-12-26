import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { EmployeeSchedulePayload } from "../types";
import { employeeScheduleApi } from "./employee-schedule.api";
import { employeeScheduleKeys } from "./employee-schedule.queries";

export function useCreateEmployeeSchedule() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: EmployeeSchedulePayload) => employeeScheduleApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: employeeScheduleKeys.lists() });
        },
    });
}

export function useUpdateEmployeeSchedule() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: EmployeeSchedulePayload;
        }) => employeeScheduleApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeScheduleKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: employeeScheduleKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteEmployeeSchedule() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            employeeScheduleApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeScheduleKeys.lists() });
            void queryClient.removeQueries({
                queryKey: employeeScheduleKeys.detail(variables.id),
            });
        },
    });
}
