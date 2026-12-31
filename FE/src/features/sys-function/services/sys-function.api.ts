import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    SysFunction,
    SysFunctionPayload,
    SysFunctionQueryParams,
} from "../types";

const BASE_PATH = "/idx-sys-function-module";
const DEFAULT_SYS_FUNCTION_QUERY: SysFunctionQueryParams = { page: 1, pageSize: 100 };

export const sysFunctionApi = {
    getAll: (params: SysFunctionQueryParams = DEFAULT_SYS_FUNCTION_QUERY): Promise<PageResult<SysFunction>> =>
        http.page<SysFunction>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<SysFunction> =>
        http.get<SysFunction>(`${BASE_PATH}/${id}`),

    create: (payload: SysFunctionPayload): Promise<SysFunction> =>
        http.post<SysFunction, SysFunctionPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: SysFunctionPayload): Promise<SysFunction> =>
        http.put<SysFunction, SysFunctionPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
