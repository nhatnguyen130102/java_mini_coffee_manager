import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { EmployeeViolationPayload } from "../types";
import { employeeViolationApi } from "./employee-violation.api";
import { employeeViolationKeys } from "./employee-violation.queries";

export function useCreateEmployeeViolation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: EmployeeViolationPayload) => employeeViolationApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: employeeViolationKeys.lists() });
        },
    });
}

export function useUpdateEmployeeViolation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: EmployeeViolationPayload;
        }) => employeeViolationApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeViolationKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: employeeViolationKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteEmployeeViolation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            employeeViolationApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeViolationKeys.lists() });
            void queryClient.removeQueries({
                queryKey: employeeViolationKeys.detail(variables.id),
            });
        },
    });
}
