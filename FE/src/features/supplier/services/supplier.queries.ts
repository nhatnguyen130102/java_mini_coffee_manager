import { useQuery } from "@tanstack/react-query";
import type { SupplierQueryParams } from "../types";
import { supplierApi } from "./supplier.api";

export const supplierKeys = {
    all: ["suppliers"] as const,
    lists: () => [...supplierKeys.all, "list"] as const,
    list: (params: SupplierQueryParams) =>
        [...supplierKeys.lists(), params] as const,
    details: () => [...supplierKeys.all, "detail"] as const,
    detail: (id: number) => [...supplierKeys.details(), id] as const,
};

const DEFAULT_SUPPLIER_QUERY: SupplierQueryParams = { page: 1, pageSize: 100 };

export function useSuppliers(params: SupplierQueryParams = DEFAULT_SUPPLIER_QUERY) {
    return useQuery({
        queryKey: supplierKeys.list(params),
        queryFn: () => supplierApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function useSupplierDetail(id: number | null) {
    return useQuery({
        queryKey: supplierKeys.detail(id ?? 0),
        queryFn: () => supplierApi.getById(id!),
        enabled: id !== null,
    });
}
