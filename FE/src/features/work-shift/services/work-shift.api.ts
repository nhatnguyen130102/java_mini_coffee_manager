import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    WorkShift,
    WorkShiftPayload,
    WorkShiftQueryParams,
} from "../types";

const BASE_PATH = "/work-shifts";
const DEFAULT_WORK_SHIFT_QUERY: WorkShiftQueryParams = { page: 1, pageSize: 100 };

export const workShiftApi = {
    getAll: (params: WorkShiftQueryParams = DEFAULT_WORK_SHIFT_QUERY): Promise<PageResult<WorkShift>> =>
        http.page<WorkShift>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<WorkShift> =>
        http.get<WorkShift>(`${BASE_PATH}/${id}`),

    create: (payload: WorkShiftPayload): Promise<WorkShift> =>
        http.post<WorkShift, WorkShiftPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: WorkShiftPayload): Promise<WorkShift> =>
        http.put<WorkShift, WorkShiftPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
