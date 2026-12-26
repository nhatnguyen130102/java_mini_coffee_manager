import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProductRecipePayload } from "../types";
import { productRecipeApi } from "./product-recipe.api";
import { productRecipeKeys } from "./product-recipe.queries";

export function useCreateProductRecipe() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ProductRecipePayload) => productRecipeApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: productRecipeKeys.lists() });
        },
    });
}

export function useUpdateProductRecipe() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: ProductRecipePayload;
        }) => productRecipeApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: productRecipeKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: productRecipeKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteProductRecipe() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            productRecipeApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: productRecipeKeys.lists() });
            void queryClient.removeQueries({
                queryKey: productRecipeKeys.detail(variables.id),
            });
        },
    });
}
