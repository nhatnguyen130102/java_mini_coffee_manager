import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Employee,
    EmployeePayload,
    EmployeeQueryParams,
} from "../types";

const BASE_PATH = "/employees";
const DEFAULT_EMPLOYEE_QUERY: EmployeeQueryParams = { page: 1, pageSize: 100 };

export const employeeApi = {
    getAll: (params: EmployeeQueryParams = DEFAULT_EMPLOYEE_QUERY): Promise<PageResult<Employee>> =>
        http.page<Employee>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Employee> =>
        http.get<Employee>(`${BASE_PATH}/${id}`),

    create: (payload: EmployeePayload): Promise<Employee> =>
        http.post<Employee, EmployeePayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: EmployeePayload): Promise<Employee> =>
        http.put<Employee, EmployeePayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
