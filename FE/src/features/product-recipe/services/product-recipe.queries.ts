import { useQuery } from "@tanstack/react-query";
import type { ProductRecipeQueryParams } from "../types";
import { productRecipeApi } from "./product-recipe.api";

export const productRecipeKeys = {
    all: ["product-recipes"] as const,
    lists: () => [...productRecipeKeys.all, "list"] as const,
    list: (params: ProductRecipeQueryParams) =>
        [...productRecipeKeys.lists(), params] as const,
    details: () => [...productRecipeKeys.all, "detail"] as const,
    detail: (id: number) => [...productRecipeKeys.details(), id] as const,
};

export function useProductRecipes(params: ProductRecipeQueryParams) {
    return useQuery({
        queryKey: productRecipeKeys.list(params),
        queryFn: () => productRecipeApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useProductRecipeDetail(id: number | null) {
    return useQuery({
        queryKey: productRecipeKeys.detail(id ?? 0),
        queryFn: () => productRecipeApi.getById(id!),
        enabled: id !== null,
    });
}
