import { useQuery } from "@tanstack/react-query";
import type { EmployeeViolationQueryParams } from "../types";
import { employeeViolationApi } from "./employee-violation.api";

export const employeeViolationKeys = {
    all: ["employee-violations"] as const,
    lists: () => [...employeeViolationKeys.all, "list"] as const,
    list: (params: EmployeeViolationQueryParams) =>
        [...employeeViolationKeys.lists(), params] as const,
    details: () => [...employeeViolationKeys.all, "detail"] as const,
    detail: (id: number) => [...employeeViolationKeys.details(), id] as const,
};

const DEFAULT_EMPLOYEE_VIOLATION_QUERY: EmployeeViolationQueryParams = { page: 1, pageSize: 100 };

export function useEmployeeViolations(params: EmployeeViolationQueryParams = DEFAULT_EMPLOYEE_VIOLATION_QUERY) {
    return useQuery({
        queryKey: employeeViolationKeys.list(params),
        queryFn: () => employeeViolationApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useEmployeeViolationDetail(id: number | null) {
    return useQuery({
        queryKey: employeeViolationKeys.detail(id ?? 0),
        queryFn: () => employeeViolationApi.getById(id!),
        enabled: id !== null,
    });
}
