import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { RolePayload } from "../types";
import { roleApi } from "./role.api";
import { roleKeys } from "./role.queries";

export function useCreateRole() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: RolePayload) => roleApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: roleKeys.lists() });
        },
    });
}

export function useUpdateRole() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: RolePayload;
        }) => roleApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: roleKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: roleKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteRole() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            roleApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: roleKeys.lists() });
            void queryClient.removeQueries({
                queryKey: roleKeys.detail(variables.id),
            });
        },
    });
}
