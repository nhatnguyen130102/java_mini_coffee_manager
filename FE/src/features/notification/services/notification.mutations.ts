import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { NotificationPayload } from "../types";
import { notificationApi } from "./notification.api";
import { notificationKeys } from "./notification.queries";

export function useCreateNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: NotificationPayload) => notificationApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: notificationKeys.lists() });
        },
    });
}

export function useUpdateNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: NotificationPayload;
        }) => notificationApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: notificationKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: notificationKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            notificationApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: notificationKeys.lists() });
            void queryClient.removeQueries({
                queryKey: notificationKeys.detail(variables.id),
            });
        },
    });
}
