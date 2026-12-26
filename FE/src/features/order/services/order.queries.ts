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

export function useOrders(params: OrderQueryParams) {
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
