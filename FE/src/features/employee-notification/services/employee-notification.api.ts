import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    EmployeeNotification,
    EmployeeNotificationPayload,
    EmployeeNotificationQueryParams,
} from "../types";

const BASE_PATH = "/employee-notifications";
const DEFAULT_EMPLOYEE_NOTIFICATION_QUERY: EmployeeNotificationQueryParams = { page: 1, pageSize: 100 };

export const employeeNotificationApi = {
    getAll: (params: EmployeeNotificationQueryParams = DEFAULT_EMPLOYEE_NOTIFICATION_QUERY): Promise<PageResult<EmployeeNotification>> =>
        http.page<EmployeeNotification>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<EmployeeNotification> =>
        http.get<EmployeeNotification>(`${BASE_PATH}/${id}`),

    create: (payload: EmployeeNotificationPayload): Promise<EmployeeNotification> =>
        http.post<EmployeeNotification, EmployeeNotificationPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: EmployeeNotificationPayload): Promise<EmployeeNotification> =>
        http.put<EmployeeNotification, EmployeeNotificationPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
