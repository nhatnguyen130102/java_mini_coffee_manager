import { useQuery } from "@tanstack/react-query";
import type { EmployeeNotificationQueryParams } from "../types";
import { employeeNotificationApi } from "./employee-notification.api";

export const employeeNotificationKeys = {
    all: ["employee-notifications"] as const,
    lists: () => [...employeeNotificationKeys.all, "list"] as const,
    list: (params: EmployeeNotificationQueryParams) =>
        [...employeeNotificationKeys.lists(), params] as const,
    details: () => [...employeeNotificationKeys.all, "detail"] as const,
    detail: (id: number) => [...employeeNotificationKeys.details(), id] as const,
};

const DEFAULT_EMPLOYEE_NOTIFICATION_QUERY: EmployeeNotificationQueryParams = { page: 1, pageSize: 100 };

export function useEmployeeNotifications(params: EmployeeNotificationQueryParams = DEFAULT_EMPLOYEE_NOTIFICATION_QUERY) {
    return useQuery({
        queryKey: employeeNotificationKeys.list(params),
        queryFn: () => employeeNotificationApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useEmployeeNotificationDetail(id: number | null) {
    return useQuery({
        queryKey: employeeNotificationKeys.detail(id ?? 0),
        queryFn: () => employeeNotificationApi.getById(id!),
        enabled: id !== null,
    });
}
