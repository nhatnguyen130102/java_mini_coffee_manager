import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    RoleFunctionPermission,
    RoleFunctionPermissionPayload,
    RoleFunctionPermissionQueryParams,
} from "../types";

const BASE_PATH = "/uk-role-function-permission";
const DEFAULT_ROLE_FUNCTION_PERMISSION_QUERY: RoleFunctionPermissionQueryParams = { page: 1, pageSize: 100 };

export const roleFunctionPermissionApi = {
    getAll: (params: RoleFunctionPermissionQueryParams = DEFAULT_ROLE_FUNCTION_PERMISSION_QUERY): Promise<PageResult<RoleFunctionPermission>> =>
        http.page<RoleFunctionPermission>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<RoleFunctionPermission> =>
        http.get<RoleFunctionPermission>(`${BASE_PATH}/${id}`),

    create: (payload: RoleFunctionPermissionPayload): Promise<RoleFunctionPermission> =>
        http.post<RoleFunctionPermission, RoleFunctionPermissionPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: RoleFunctionPermissionPayload): Promise<RoleFunctionPermission> =>
        http.put<RoleFunctionPermission, RoleFunctionPermissionPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
