import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Product,
    ProductPayload,
    ProductQueryParams,
} from "../types";

const BASE_PATH = "/products";
const DEFAULT_PRODUCT_QUERY: ProductQueryParams = { page: 1, pageSize: 100 };

export const productApi = {
    getAll: (params: ProductQueryParams = DEFAULT_PRODUCT_QUERY): Promise<PageResult<Product>> =>
        http.page<Product>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Product> =>
        http.get<Product>(`${BASE_PATH}/${id}`),

    create: (payload: ProductPayload): Promise<Product> =>
        http.post<Product, ProductPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: ProductPayload): Promise<Product> =>
        http.put<Product, ProductPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
