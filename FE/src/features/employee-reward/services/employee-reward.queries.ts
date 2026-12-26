import { useQuery } from "@tanstack/react-query";
import type { EmployeeRewardQueryParams } from "../types";
import { employeeRewardApi } from "./employee-reward.api";

export const employeeRewardKeys = {
    all: ["employee-rewards"] as const,
    lists: () => [...employeeRewardKeys.all, "list"] as const,
    list: (params: EmployeeRewardQueryParams) =>
        [...employeeRewardKeys.lists(), params] as const,
    details: () => [...employeeRewardKeys.all, "detail"] as const,
    detail: (id: number) => [...employeeRewardKeys.details(), id] as const,
};

export function useEmployeeRewards(params: EmployeeRewardQueryParams) {
    return useQuery({
        queryKey: employeeRewardKeys.list(params),
        queryFn: () => employeeRewardApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useEmployeeRewardDetail(id: number | null) {
    return useQuery({
        queryKey: employeeRewardKeys.detail(id ?? 0),
        queryFn: () => employeeRewardApi.getById(id!),
        enabled: id !== null,
    });
}
