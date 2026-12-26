import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CategoryPayload } from "../types";
import { categoryApi } from "./category.api";
import { categoryKeys } from "./category.queries";

export function useCreateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CategoryPayload) => categoryApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
        },
    });
}

export function useUpdateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: CategoryPayload;
        }) => categoryApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: categoryKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            categoryApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
            void queryClient.removeQueries({
                queryKey: categoryKeys.detail(variables.id),
            });
        },
    });
}
