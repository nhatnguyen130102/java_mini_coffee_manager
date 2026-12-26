import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { OrderItemPayload } from "../types";
import { orderItemApi } from "./order-item.api";
import { orderItemKeys } from "./order-item.queries";

export function useCreateOrderItem() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: OrderItemPayload) => orderItemApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: orderItemKeys.lists() });
        },
    });
}

export function useUpdateOrderItem() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: OrderItemPayload;
        }) => orderItemApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: orderItemKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: orderItemKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteOrderItem() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            orderItemApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: orderItemKeys.lists() });
            void queryClient.removeQueries({
                queryKey: orderItemKeys.detail(variables.id),
            });
        },
    });
}
