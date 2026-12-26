import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { InventoryTransactionPayload } from "../types";
import { inventoryTransactionApi } from "./inventory-transaction.api";
import { inventoryTransactionKeys } from "./inventory-transaction.queries";

export function useCreateInventoryTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: InventoryTransactionPayload) => inventoryTransactionApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: inventoryTransactionKeys.lists() });
        },
    });
}

export function useUpdateInventoryTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: InventoryTransactionPayload;
        }) => inventoryTransactionApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: inventoryTransactionKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: inventoryTransactionKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteInventoryTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            inventoryTransactionApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: inventoryTransactionKeys.lists() });
            void queryClient.removeQueries({
                queryKey: inventoryTransactionKeys.detail(variables.id),
            });
        },
    });
}
