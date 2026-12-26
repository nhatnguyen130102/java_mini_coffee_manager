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

export function useSalaryStructures(params: SalaryStructureQueryParams) {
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
