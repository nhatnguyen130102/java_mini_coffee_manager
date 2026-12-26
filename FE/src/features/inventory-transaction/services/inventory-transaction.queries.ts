import { useQuery } from "@tanstack/react-query";
import type { InventoryTransactionQueryParams } from "../types";
import { inventoryTransactionApi } from "./inventory-transaction.api";

export const inventoryTransactionKeys = {
    all: ["inventory-transactions"] as const,
    lists: () => [...inventoryTransactionKeys.all, "list"] as const,
    list: (params: InventoryTransactionQueryParams) =>
        [...inventoryTransactionKeys.lists(), params] as const,
    details: () => [...inventoryTransactionKeys.all, "detail"] as const,
    detail: (id: number) => [...inventoryTransactionKeys.details(), id] as const,
};

export function useInventoryTransactions(params: InventoryTransactionQueryParams) {
    return useQuery({
        queryKey: inventoryTransactionKeys.list(params),
        queryFn: () => inventoryTransactionApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useInventoryTransactionDetail(id: number | null) {
    return useQuery({
        queryKey: inventoryTransactionKeys.detail(id ?? 0),
        queryFn: () => inventoryTransactionApi.getById(id!),
        enabled: id !== null,
    });
}
