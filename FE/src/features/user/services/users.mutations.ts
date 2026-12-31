import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UserPayload } from "../types";
import { userApi } from "./user.api";
import { userKeys } from "./users.queries";

export function useCreateUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UserPayload) => userApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
        },
    });
}

export function useUpdateUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
                payload: UserPayload;
        }) => userApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: userKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            userApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
            void queryClient.removeQueries({
                queryKey: userKeys.detail(variables.id),
            });
        },
    });
}
