import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    PermissionMap,
    Role,
    RolePayload,
    RoleQueryParams,
} from "../types";

const BASE_PATH = "/roles";

export const roleApi = {
    getAll: (params: RoleQueryParams): Promise<PageResult<Role>> =>
        http.page<Role>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Role> =>
        http.get<Role>(`${BASE_PATH}/${id}`),

    create: (payload: RolePayload): Promise<Role> =>
        http.post<Role, RolePayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: RolePayload): Promise<Role> =>
        http.put<Role, RolePayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
    
    updatePermissions: (
        id: number,
        permissions: PermissionMap
    ): Promise<Role> =>
        http.put<Role>(
            `/roles/${id}/permissions`,
            { permissions }
        ),
};
