import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    SidebarFunctionMapping,
    SidebarFunctionMappingPayload,
    SidebarFunctionMappingQueryParams,
} from "../types";

const BASE_PATH = "/sidebar-function-mappings";
const DEFAULT_SIDEBAR_FUNCTION_MAPPING_QUERY: SidebarFunctionMappingQueryParams = { page: 1, pageSize: 100 };

export const sidebarFunctionMappingApi = {
    getAll: (params: SidebarFunctionMappingQueryParams = DEFAULT_SIDEBAR_FUNCTION_MAPPING_QUERY): Promise<PageResult<SidebarFunctionMapping>> =>
        http.page<SidebarFunctionMapping>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<SidebarFunctionMapping> =>
        http.get<SidebarFunctionMapping>(`${BASE_PATH}/${id}`),

    create: (payload: SidebarFunctionMappingPayload): Promise<SidebarFunctionMapping> =>
        http.post<SidebarFunctionMapping, SidebarFunctionMappingPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: SidebarFunctionMappingPayload): Promise<SidebarFunctionMapping> =>
        http.put<SidebarFunctionMapping, SidebarFunctionMappingPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
