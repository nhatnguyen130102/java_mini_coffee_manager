import { useQuery } from "@tanstack/react-query";
import type { ProductQueryParams } from "../types";
import { productApi } from "./product.api";

export const productKeys = {
    all: ["products"] as const,
    lists: () => [...productKeys.all, "list"] as const,
    list: (params: ProductQueryParams) =>
        [...productKeys.lists(), params] as const,
    details: () => [...productKeys.all, "detail"] as const,
    detail: (id: number) => [...productKeys.details(), id] as const,
};

const DEFAULT_PRODUCT_QUERY: ProductQueryParams = { page: 1, pageSize: 100 };

export function useProducts(params: ProductQueryParams = DEFAULT_PRODUCT_QUERY) {
    return useQuery({
        queryKey: productKeys.list(params),
        queryFn: () => productApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useProductDetail(id: number | null) {
    return useQuery({
        queryKey: productKeys.detail(id ?? 0),
        queryFn: () => productApi.getById(id!),
        enabled: id !== null,
    });
}
