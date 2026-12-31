import { useQuery } from "@tanstack/react-query";
import type { IngredientQueryParams } from "../types";
import { ingredientApi } from "./ingredient.api";

export const ingredientKeys = {
    all: ["ingredients"] as const,
    lists: () => [...ingredientKeys.all, "list"] as const,
    list: (params: IngredientQueryParams) =>
        [...ingredientKeys.lists(), params] as const,
    details: () => [...ingredientKeys.all, "detail"] as const,
    detail: (id: number) => [...ingredientKeys.details(), id] as const,
};

const DEFAULT_INGREDIENT_QUERY: IngredientQueryParams = { page: 1, pageSize: 100 };

export function useIngredients(params: IngredientQueryParams = DEFAULT_INGREDIENT_QUERY) {
    return useQuery({
        queryKey: ingredientKeys.list(params),
        queryFn: () => ingredientApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useIngredientDetail(id: number | null) {
    return useQuery({
        queryKey: ingredientKeys.detail(id ?? 0),
        queryFn: () => ingredientApi.getById(id!),
        enabled: id !== null,
    });
}
