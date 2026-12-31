import { useQuery } from "@tanstack/react-query";
import type { SalaryStructureQueryParams } from "../types";
import { salaryStructureApi } from "./salary-structure.api";

export const salaryStructureKeys = {
    all: ["salary-structures"] as const,
    lists: () => [...salaryStructureKeys.all, "list"] as const,
    list: (params: SalaryStructureQueryParams) =>
        [...salaryStructureKeys.lists(), params] as const,
    details: () => [...salaryStructureKeys.all, "detail"] as const,
    detail: (id: number) => [...salaryStructureKeys.details(), id] as const,
};

const DEFAULT_SALARY_STRUCTURE_QUERY: SalaryStructureQueryParams = { page: 1, pageSize: 100 };

export function useSalaryStructures(params: SalaryStructureQueryParams = DEFAULT_SALARY_STRUCTURE_QUERY) {
    return useQuery({
        queryKey: salaryStructureKeys.list(params),
        queryFn: () => salaryStructureApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useSalaryStructureDetail(id: number | null) {
    return useQuery({
        queryKey: salaryStructureKeys.detail(id ?? 0),
        queryFn: () => salaryStructureApi.getById(id!),
        enabled: id !== null,
    });
}
