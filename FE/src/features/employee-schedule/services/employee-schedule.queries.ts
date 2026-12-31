import { useQuery } from "@tanstack/react-query";
import type { EmployeeScheduleQueryParams } from "../types";
import { employeeScheduleApi } from "./employee-schedule.api";

export const employeeScheduleKeys = {
    all: ["employee-schedules"] as const,
    lists: () => [...employeeScheduleKeys.all, "list"] as const,
    list: (params: EmployeeScheduleQueryParams) =>
        [...employeeScheduleKeys.lists(), params] as const,
    details: () => [...employeeScheduleKeys.all, "detail"] as const,
    detail: (id: number) => [...employeeScheduleKeys.details(), id] as const,
};

const DEFAULT_EMPLOYEE_SCHEDULE_QUERY: EmployeeScheduleQueryParams = { page: 1, pageSize: 100 };

export function useEmployeeSchedules(params: EmployeeScheduleQueryParams = DEFAULT_EMPLOYEE_SCHEDULE_QUERY) {
    return useQuery({
        queryKey: employeeScheduleKeys.list(params),
        queryFn: () => employeeScheduleApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useEmployeeScheduleDetail(id: number | null) {
    return useQuery({
        queryKey: employeeScheduleKeys.detail(id ?? 0),
        queryFn: () => employeeScheduleApi.getById(id!),
        enabled: id !== null,
    });
}
