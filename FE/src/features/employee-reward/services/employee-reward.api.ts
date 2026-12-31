import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    EmployeeReward,
    EmployeeRewardPayload,
    EmployeeRewardQueryParams,
} from "../types";

const BASE_PATH = "/employee-rewards";
const DEFAULT_EMPLOYEE_REWARD_QUERY: EmployeeRewardQueryParams = { page: 1, pageSize: 100 };

export const employeeRewardApi = {
    getAll: (params: EmployeeRewardQueryParams = DEFAULT_EMPLOYEE_REWARD_QUERY): Promise<PageResult<EmployeeReward>> =>
        http.page<EmployeeReward>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<EmployeeReward> =>
        http.get<EmployeeReward>(`${BASE_PATH}/${id}`),

    create: (payload: EmployeeRewardPayload): Promise<EmployeeReward> =>
        http.post<EmployeeReward, EmployeeRewardPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: EmployeeRewardPayload): Promise<EmployeeReward> =>
        http.put<EmployeeReward, EmployeeRewardPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
