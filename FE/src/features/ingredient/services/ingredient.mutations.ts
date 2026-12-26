import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { IngredientPayload } from "../types";
import { ingredientApi } from "./ingredient.api";
import { ingredientKeys } from "./ingredient.queries";

export function useCreateIngredient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: IngredientPayload) => ingredientApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ingredientKeys.lists() });
        },
    });
}

export function useUpdateIngredient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: IngredientPayload;
        }) => ingredientApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: ingredientKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: ingredientKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteIngredient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            ingredientApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: ingredientKeys.lists() });
            void queryClient.removeQueries({
                queryKey: ingredientKeys.detail(variables.id),
            });
        },
    });
}
