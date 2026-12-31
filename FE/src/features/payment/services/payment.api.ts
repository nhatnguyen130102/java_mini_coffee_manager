import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Payment,
    PaymentPayload,
    PaymentQueryParams,
} from "../types";

const BASE_PATH = "/payments";
const DEFAULT_PAYMENT_QUERY: PaymentQueryParams = { page: 1, pageSize: 100 };

export const paymentApi = {
    getAll: (params: PaymentQueryParams = DEFAULT_PAYMENT_QUERY): Promise<PageResult<Payment>> =>
        http.page<Payment>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Payment> =>
        http.get<Payment>(`${BASE_PATH}/${id}`),

    create: (payload: PaymentPayload): Promise<Payment> =>
        http.post<Payment, PaymentPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: PaymentPayload): Promise<Payment> =>
        http.put<Payment, PaymentPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
