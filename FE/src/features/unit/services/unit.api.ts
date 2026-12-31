import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Unit,
    UnitPayload,
    UnitQueryParams,
} from "../types";

const BASE_PATH = "/units";
const DEFAULT_UNIT_QUERY: UnitQueryParams = { page: 1, pageSize: 100 };

export const unitApi = {
    getAll: (params: UnitQueryParams = DEFAULT_UNIT_QUERY): Promise<PageResult<Unit>> =>
        http.page<Unit>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Unit> =>
        http.get<Unit>(`${BASE_PATH}/${id}`),

    create: (payload: UnitPayload): Promise<Unit> =>
        http.post<Unit, UnitPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: UnitPayload): Promise<Unit> =>
        http.put<Unit, UnitPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
