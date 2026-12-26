import { useQuery } from "@tanstack/react-query";
import type { PaymentQueryParams } from "../types";
import { paymentApi } from "./payment.api";

export const paymentKeys = {
    all: ["payments"] as const,
    lists: () => [...paymentKeys.all, "list"] as const,
    list: (params: PaymentQueryParams) =>
        [...paymentKeys.lists(), params] as const,
    details: () => [...paymentKeys.all, "detail"] as const,
    detail: (id: number) => [...paymentKeys.details(), id] as const,
};

export function usePayments(params: PaymentQueryParams) {
    return useQuery({
        queryKey: paymentKeys.list(params),
        queryFn: () => paymentApi.getAll(params),
        placeholderData: (previousData) => previousData,
    });
}

export function usePaymentDetail(id: number | null) {
    return useQuery({
        queryKey: paymentKeys.detail(id ?? 0),
        queryFn: () => paymentApi.getById(id!),
        enabled: id !== null,
    });
}
