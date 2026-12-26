import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProductPayload } from "../types";
import { productApi } from "./product.api";
import { productKeys } from "./product.queries";

export function useCreateProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ProductPayload) => productApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: productKeys.lists() });
        },
    });
}

export function useUpdateProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: ProductPayload;
        }) => productApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: productKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: productKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            productApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: productKeys.lists() });
            void queryClient.removeQueries({
                queryKey: productKeys.detail(variables.id),
            });
        },
    });
}
