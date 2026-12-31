import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Supplier,
    SupplierPayload,
    SupplierQueryParams,
} from "../types";

const BASE_PATH = "/suppliers";
const DEFAULT_SUPPLIER_QUERY: SupplierQueryParams = { page: 1, pageSize: 100 };

export const supplierApi = {
    getAll: (params: SupplierQueryParams = DEFAULT_SUPPLIER_QUERY): Promise<PageResult<Supplier>> =>
        http.page<Supplier>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Supplier> =>
        http.get<Supplier>(`${BASE_PATH}/${id}`),

    create: (payload: SupplierPayload): Promise<Supplier> =>
        http.post<Supplier, SupplierPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: SupplierPayload): Promise<Supplier> =>
        http.put<Supplier, SupplierPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
