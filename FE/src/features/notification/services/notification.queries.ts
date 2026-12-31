import { useQuery } from "@tanstack/react-query";
import type { NotificationQueryParams } from "../types";
import { notificationApi } from "./notification.api";

export const notificationKeys = {
    all: ["notifications"] as const,
    lists: () => [...notificationKeys.all, "list"] as const,
    list: (params: NotificationQueryParams) =>
        [...notificationKeys.lists(), params] as const,
    details: () => [...notificationKeys.all, "detail"] as const,
    detail: (id: number) => [...notificationKeys.details(), id] as const,
};

const DEFAULT_NOTIFICATION_QUERY: NotificationQueryParams = { page: 1, pageSize: 100 };

export function useNotifications(params: NotificationQueryParams = DEFAULT_NOTIFICATION_QUERY) {
    return useQuery({
        queryKey: notificationKeys.list(params),
        queryFn: () => notificationApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useNotificationDetail(id: number | null) {
    return useQuery({
        queryKey: notificationKeys.detail(id ?? 0),
        queryFn: () => notificationApi.getById(id!),
        enabled: id !== null,
    });
}
