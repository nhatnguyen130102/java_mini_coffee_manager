import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { EmployeeNotificationPayload } from "../types";
import { employeeNotificationApi } from "./employee-notification.api";
import { employeeNotificationKeys } from "./employee-notification.queries";

export function useCreateEmployeeNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: EmployeeNotificationPayload) => employeeNotificationApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: employeeNotificationKeys.lists() });
        },
    });
}

export function useUpdateEmployeeNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: EmployeeNotificationPayload;
        }) => employeeNotificationApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeNotificationKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: employeeNotificationKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteEmployeeNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            employeeNotificationApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeNotificationKeys.lists() });
            void queryClient.removeQueries({
                queryKey: employeeNotificationKeys.detail(variables.id),
            });
        },
    });
}
