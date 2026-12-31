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

const DEFAULT_ORDER_ITEM_QUERY: OrderItemQueryParams = { page: 1, pageSize: 100 };

export function useOrderItems(params: OrderItemQueryParams = DEFAULT_ORDER_ITEM_QUERY) {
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
