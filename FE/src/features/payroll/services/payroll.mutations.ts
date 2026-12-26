import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PayrollPayload } from "../types";
import { payrollApi } from "./payroll.api";
import { payrollKeys } from "./payroll.queries";

export function useCreatePayroll() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: PayrollPayload) => payrollApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: payrollKeys.lists() });
        },
    });
}

export function useUpdatePayroll() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: PayrollPayload;
        }) => payrollApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: payrollKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: payrollKeys.detail(variables.id),
            });
        },
    });
}

export function useDeletePayroll() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            payrollApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: payrollKeys.lists() });
            void queryClient.removeQueries({
                queryKey: payrollKeys.detail(variables.id),
            });
        },
    });
}
