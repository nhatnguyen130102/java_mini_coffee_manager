import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SupplierPayload } from "../types";
import { supplierApi } from "./supplier.api";
import { supplierKeys } from "./supplier.queries";

export function useCreateSupplier() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: SupplierPayload) => supplierApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: supplierKeys.lists() });
        },
    });
}

export function useUpdateSupplier() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: SupplierPayload;
        }) => supplierApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: supplierKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: supplierKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteSupplier() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            supplierApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: supplierKeys.lists() });
            void queryClient.removeQueries({
                queryKey: supplierKeys.detail(variables.id),
            });
        },
    });
}
