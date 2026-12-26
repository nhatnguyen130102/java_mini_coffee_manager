import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    InventoryTransaction,
    InventoryTransactionPayload,
    InventoryTransactionQueryParams,
} from "../types";

const BASE_PATH = "/inventory-transactions";

export const inventoryTransactionApi = {
    getAll: (params: InventoryTransactionQueryParams): Promise<PageResult<InventoryTransaction>> =>
        http.page<InventoryTransaction>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<InventoryTransaction> =>
        http.get<InventoryTransaction>(`${BASE_PATH}/${id}`),

    create: (payload: InventoryTransactionPayload): Promise<InventoryTransaction> =>
        http.post<InventoryTransaction, InventoryTransactionPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: InventoryTransactionPayload): Promise<InventoryTransaction> =>
        http.put<InventoryTransaction, InventoryTransactionPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
