import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { RoleFunctionPermissionPayload } from "../types";
import { roleFunctionPermissionApi } from "./role-function-permission.api";
import { roleFunctionPermissionKeys } from "./role-function-permission.queries";

export function useCreateRoleFunctionPermission() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: RoleFunctionPermissionPayload) => roleFunctionPermissionApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: roleFunctionPermissionKeys.lists() });
        },
    });
}

export function useUpdateRoleFunctionPermission() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: RoleFunctionPermissionPayload;
        }) => roleFunctionPermissionApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: roleFunctionPermissionKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: roleFunctionPermissionKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteRoleFunctionPermission() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            roleFunctionPermissionApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: roleFunctionPermissionKeys.lists() });
            void queryClient.removeQueries({
                queryKey: roleFunctionPermissionKeys.detail(variables.id),
            });
        },
    });
}
