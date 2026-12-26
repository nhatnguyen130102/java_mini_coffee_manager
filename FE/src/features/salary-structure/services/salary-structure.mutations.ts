import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SalaryStructurePayload } from "../types";
import { salaryStructureApi } from "./salary-structure.api";
import { salaryStructureKeys } from "./salary-structure.queries";

export function useCreateSalaryStructure() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: SalaryStructurePayload) => salaryStructureApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: salaryStructureKeys.lists() });
        },
    });
}

export function useUpdateSalaryStructure() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: SalaryStructurePayload;
        }) => salaryStructureApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: salaryStructureKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: salaryStructureKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteSalaryStructure() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            salaryStructureApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: salaryStructureKeys.lists() });
            void queryClient.removeQueries({
                queryKey: salaryStructureKeys.detail(variables.id),
            });
        },
    });
}
