import { useQuery } from "@tanstack/react-query";
import type { OrderQueryParams } from "../types";
import { orderApi } from "./order.api";

export const orderKeys = {
    all: ["orders"] as const,
    lists: () => [...orderKeys.all, "list"] as const,
    list: (params: OrderQueryParams) =>
        [...orderKeys.lists(), params] as const,
    details: () => [...orderKeys.all, "detail"] as const,
    detail: (id: number) => [...orderKeys.details(), id] as const,
};

const DEFAULT_ORDER_QUERY: OrderQueryParams = { page: 1, pageSize: 100 };

export function useOrders(params: OrderQueryParams = DEFAULT_ORDER_QUERY) {
    return useQuery({
        queryKey: orderKeys.list(params),
        queryFn: () => orderApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useOrderDetail(id: number | null) {
    return useQuery({
        queryKey: orderKeys.detail(id ?? 0),
        queryFn: () => orderApi.getById(id!),
        enabled: id !== null,
    });
}
