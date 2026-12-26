import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateUserPayload, UpdateUserPayload } from "../types";
import { usersApi } from "./user.api";
import { userKeys } from "./users.queries";

export function useCreateUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateUserPayload) => usersApi.create(payload),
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
            payload: UpdateUserPayload;
        }) => usersApi.update(id, payload),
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
            usersApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: userKeys.lists() });
            void queryClient.removeQueries({
                queryKey: userKeys.detail(variables.id),
            });
        },
    });
}
