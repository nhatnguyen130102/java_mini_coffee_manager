import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    OrderItem,
    OrderItemPayload,
    OrderItemQueryParams,
} from "../types";

const BASE_PATH = "/order-items";

export const orderItemApi = {
    getAll: (params: OrderItemQueryParams): Promise<PageResult<OrderItem>> =>
        http.page<OrderItem>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<OrderItem> =>
        http.get<OrderItem>(`${BASE_PATH}/${id}`),

    create: (payload: OrderItemPayload): Promise<OrderItem> =>
        http.post<OrderItem, OrderItemPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: OrderItemPayload): Promise<OrderItem> =>
        http.put<OrderItem, OrderItemPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
