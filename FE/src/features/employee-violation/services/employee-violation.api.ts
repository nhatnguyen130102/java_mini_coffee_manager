import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    EmployeeViolation,
    EmployeeViolationPayload,
    EmployeeViolationQueryParams,
} from "../types";

const BASE_PATH = "/employee-violations";
const DEFAULT_EMPLOYEE_VIOLATION_QUERY: EmployeeViolationQueryParams = { page: 1, pageSize: 100 };

export const employeeViolationApi = {
    getAll: (params: EmployeeViolationQueryParams = DEFAULT_EMPLOYEE_VIOLATION_QUERY): Promise<PageResult<EmployeeViolation>> =>
        http.page<EmployeeViolation>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<EmployeeViolation> =>
        http.get<EmployeeViolation>(`${BASE_PATH}/${id}`),

    create: (payload: EmployeeViolationPayload): Promise<EmployeeViolation> =>
        http.post<EmployeeViolation, EmployeeViolationPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: EmployeeViolationPayload): Promise<EmployeeViolation> =>
        http.put<EmployeeViolation, EmployeeViolationPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
