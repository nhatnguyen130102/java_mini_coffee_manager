import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { EmployeeRewardPayload } from "../types";
import { employeeRewardApi } from "./employee-reward.api";
import { employeeRewardKeys } from "./employee-reward.queries";

export function useCreateEmployeeReward() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: EmployeeRewardPayload) => employeeRewardApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: employeeRewardKeys.lists() });
        },
    });
}

export function useUpdateEmployeeReward() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: EmployeeRewardPayload;
        }) => employeeRewardApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeRewardKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: employeeRewardKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteEmployeeReward() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            employeeRewardApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: employeeRewardKeys.lists() });
            void queryClient.removeQueries({
                queryKey: employeeRewardKeys.detail(variables.id),
            });
        },
    });
}
