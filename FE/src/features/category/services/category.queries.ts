import { useQuery } from "@tanstack/react-query";
import type { CategoryQueryParams } from "../types";
import { categoryApi } from "./category.api";

export const categoryKeys = {
    all: ["categorys"] as const,
    lists: () => [...categoryKeys.all, "list"] as const,
    list: (params: CategoryQueryParams) =>
        [...categoryKeys.lists(), params] as const,
    details: () => [...categoryKeys.all, "detail"] as const,
    detail: (id: number) => [...categoryKeys.details(), id] as const,
};

const DEFAULT_CATEGORY_QUERY: CategoryQueryParams = { page: 1, pageSize: 100 };

export function useCategories(params: CategoryQueryParams = DEFAULT_CATEGORY_QUERY) {
    return useQuery({
        queryKey: categoryKeys.list(params),
        queryFn: () => categoryApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useCategoryDetail(id: number | null) {
    return useQuery({
        queryKey: categoryKeys.detail(id ?? 0),
        queryFn: () => categoryApi.getById(id!),
        enabled: id !== null,
    });
}
