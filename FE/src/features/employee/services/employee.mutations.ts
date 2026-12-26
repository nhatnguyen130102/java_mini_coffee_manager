import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { EmployeePayload } from "../types";
import { employeeApi } from "./employee.api";
import { employeeKeys } from "./employee.queries";

export function useCreateEmployee() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: EmployeePayload) => employeeApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: employeeKeys.lists() });
        },
    });
}

export function useUpdateEmployee() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: EmployeePayload;
        }) => employeeApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: employeeKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteEmployee() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            employeeApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeKeys.lists() });
            void queryClient.removeQueries({
                queryKey: employeeKeys.detail(variables.id),
            });
        },
    });
}
