import { useQuery } from "@tanstack/react-query";
import type { OrderItemQueryParams } from "../types";
import { orderItemApi } from "./order-item.api";

export const orderItemKeys = {
    all: ["order-items"] as const,
    lists: () => [...orderItemKeys.all, "list"] as const,
    list: (params: OrderItemQueryParams) =>
        [...orderItemKeys.lists(), params] as const,
    details: () => [...orderItemKeys.all, "detail"] as const,
    detail: (id: number) => [...orderItemKeys.details(), id] as const,
};

export function useOrderItems(params: OrderItemQueryParams) {
    return useQuery({
        queryKey: orderItemKeys.list(params),
        queryFn: () => orderItemApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useOrderItemDetail(id: number | null) {
    return useQuery({
        queryKey: orderItemKeys.detail(id ?? 0),
        queryFn: () => orderItemApi.getById(id!),
        enabled: id !== null,
    });
}
