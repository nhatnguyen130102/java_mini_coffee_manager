import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { OrderPayload } from "../types";
import { orderApi } from "./order.api";
import { orderKeys } from "./order.queries";

export function useCreateOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: OrderPayload) => orderApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
        },
    });
}

export function useUpdateOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: OrderPayload;
        }) => orderApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: orderKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            orderApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
            void queryClient.removeQueries({
                queryKey: orderKeys.detail(variables.id),
            });
        },
    });
}
