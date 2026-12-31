import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Payroll,
    PayrollPayload,
    PayrollQueryParams,
} from "../types";

const BASE_PATH = "/payrolls";
const DEFAULT_PAYROLL_QUERY: PayrollQueryParams = { page: 1, pageSize: 100 };

export const payrollApi = {
    getAll: (params: PayrollQueryParams = DEFAULT_PAYROLL_QUERY): Promise<PageResult<Payroll>> =>
        http.page<Payroll>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Payroll> =>
        http.get<Payroll>(`${BASE_PATH}/${id}`),

    create: (payload: PayrollPayload): Promise<Payroll> =>
        http.post<Payroll, PayrollPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: PayrollPayload): Promise<Payroll> =>
        http.put<Payroll, PayrollPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
