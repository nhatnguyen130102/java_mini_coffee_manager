import { useQuery } from "@tanstack/react-query";
import type { EmployeeQueryParams } from "../types";
import { employeeApi } from "./employee.api";

export const employeeKeys = {
    all: ["employees"] as const,
    lists: () => [...employeeKeys.all, "list"] as const,
    list: (params: EmployeeQueryParams) =>
        [...employeeKeys.lists(), params] as const,
    details: () => [...employeeKeys.all, "detail"] as const,
    detail: (id: number) => [...employeeKeys.details(), id] as const,
};

export function useEmployees(params: EmployeeQueryParams) {
    return useQuery({
        queryKey: employeeKeys.list(params),
        queryFn: () => employeeApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useEmployeeDetail(id: number | null) {
    return useQuery({
        queryKey: employeeKeys.detail(id ?? 0),
        queryFn: () => employeeApi.getById(id!),
        enabled: id !== null,
    });
}
