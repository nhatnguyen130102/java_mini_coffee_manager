import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PaymentPayload } from "../types";
import { paymentApi } from "./payment.api";
import { paymentKeys } from "./payment.queries";

export function useCreatePayment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: PaymentPayload) => paymentApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: paymentKeys.lists() });
        },
    });
}

export function useUpdatePayment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: PaymentPayload;
        }) => paymentApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: paymentKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: paymentKeys.detail(variables.id),
            });
        },
    });
}

export function useDeletePayment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            paymentApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: paymentKeys.lists() });
            void queryClient.removeQueries({
                queryKey: paymentKeys.detail(variables.id),
            });
        },
    });
}
