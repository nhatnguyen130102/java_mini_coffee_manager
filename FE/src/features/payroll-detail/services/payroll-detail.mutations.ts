import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PayrollDetailPayload } from "../types";
import { payrollDetailApi } from "./payroll-detail.api";
import { payrollDetailKeys } from "./payroll-detail.queries";

export function useCreatePayrollDetail() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: PayrollDetailPayload) => payrollDetailApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: payrollDetailKeys.lists() });
        },
    });
}

export function useUpdatePayrollDetail() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: PayrollDetailPayload;
        }) => payrollDetailApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: payrollDetailKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: payrollDetailKeys.detail(variables.id),
            });
        },
    });
}

export function useDeletePayrollDetail() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            payrollDetailApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: payrollDetailKeys.lists() });
            void queryClient.removeQueries({
                queryKey: payrollDetailKeys.detail(variables.id),
            });
        },
    });
}
