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

const DEFAULT_PRODUCT_RECIPE_QUERY: ProductRecipeQueryParams = { page: 1, pageSize: 100 };

export function useProductRecipes(params: ProductRecipeQueryParams = DEFAULT_PRODUCT_RECIPE_QUERY) {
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
