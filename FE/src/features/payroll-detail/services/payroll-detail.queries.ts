import { useQuery } from "@tanstack/react-query";
import type { PayrollDetailQueryParams } from "../types";
import { payrollDetailApi } from "./payroll-detail.api";

export const payrollDetailKeys = {
    all: ["payroll-details"] as const,
    lists: () => [...payrollDetailKeys.all, "list"] as const,
    list: (params: PayrollDetailQueryParams) =>
        [...payrollDetailKeys.lists(), params] as const,
    details: () => [...payrollDetailKeys.all, "detail"] as const,
    detail: (id: number) => [...payrollDetailKeys.details(), id] as const,
};

const DEFAULT_PAYROLL_DETAIL_QUERY: PayrollDetailQueryParams = { page: 1, pageSize: 100 };

export function usePayrollDetails(params: PayrollDetailQueryParams = DEFAULT_PAYROLL_DETAIL_QUERY) {
    return useQuery({
        queryKey: payrollDetailKeys.list(params),
        queryFn: () => payrollDetailApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function usePayrollDetailDetail(id: number | null) {
    return useQuery({
        queryKey: payrollDetailKeys.detail(id ?? 0),
        queryFn: () => payrollDetailApi.getById(id!),
        enabled: id !== null,
    });
}
