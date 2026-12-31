import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    PayrollDetail,
    PayrollDetailPayload,
    PayrollDetailQueryParams,
} from "../types";

const BASE_PATH = "/payroll-details";
const DEFAULT_PAYROLL_DETAIL_QUERY: PayrollDetailQueryParams = { page: 1, pageSize: 100 };

export const payrollDetailApi = {
    getAll: (params: PayrollDetailQueryParams = DEFAULT_PAYROLL_DETAIL_QUERY): Promise<PageResult<PayrollDetail>> =>
        http.page<PayrollDetail>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<PayrollDetail> =>
        http.get<PayrollDetail>(`${BASE_PATH}/${id}`),

    create: (payload: PayrollDetailPayload): Promise<PayrollDetail> =>
        http.post<PayrollDetail, PayrollDetailPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: PayrollDetailPayload): Promise<PayrollDetail> =>
        http.put<PayrollDetail, PayrollDetailPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
