import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Order,
    OrderPayload,
    OrderQueryParams,
} from "../types";

const BASE_PATH = "/orders";
const DEFAULT_ORDER_QUERY: OrderQueryParams = { page: 1, pageSize: 100 };

export const orderApi = {
    getAll: (params: OrderQueryParams = DEFAULT_ORDER_QUERY): Promise<PageResult<Order>> =>
        http.page<Order>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Order> =>
        http.get<Order>(`${BASE_PATH}/${id}`),

    create: (payload: OrderPayload): Promise<Order> =>
        http.post<Order, OrderPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: OrderPayload): Promise<Order> =>
        http.put<Order, OrderPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
