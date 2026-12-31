import { useQuery } from "@tanstack/react-query";
import type { PayrollQueryParams } from "../types";
import { payrollApi } from "./payroll.api";

export const payrollKeys = {
    all: ["payrolls"] as const,
    lists: () => [...payrollKeys.all, "list"] as const,
    list: (params: PayrollQueryParams) =>
        [...payrollKeys.lists(), params] as const,
    details: () => [...payrollKeys.all, "detail"] as const,
    detail: (id: number) => [...payrollKeys.details(), id] as const,
};

const DEFAULT_PAYROLL_QUERY: PayrollQueryParams = { page: 1, pageSize: 100 };

export function usePayrolls(params: PayrollQueryParams = DEFAULT_PAYROLL_QUERY) {
    return useQuery({
        queryKey: payrollKeys.list(params),
        queryFn: () => payrollApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function usePayrollDetail(id: number | null) {
    return useQuery({
        queryKey: payrollKeys.detail(id ?? 0),
        queryFn: () => payrollApi.getById(id!),
        enabled: id !== null,
    });
}
