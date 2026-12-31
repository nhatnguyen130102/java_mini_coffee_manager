import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    AttendanceRecord,
    AttendanceRecordPayload,
    AttendanceRecordQueryParams,
} from "../types";

const BASE_PATH = "/attendance-records";
const DEFAULT_ATTENDANCE_RECORD_QUERY: AttendanceRecordQueryParams = { page: 1, pageSize: 100 };

export const attendanceRecordApi = {
    getAll: (params: AttendanceRecordQueryParams = DEFAULT_ATTENDANCE_RECORD_QUERY): Promise<PageResult<AttendanceRecord>> =>
        http.page<AttendanceRecord>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<AttendanceRecord> =>
        http.get<AttendanceRecord>(`${BASE_PATH}/${id}`),

    create: (payload: AttendanceRecordPayload): Promise<AttendanceRecord> =>
        http.post<AttendanceRecord, AttendanceRecordPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: AttendanceRecordPayload): Promise<AttendanceRecord> =>
        http.put<AttendanceRecord, AttendanceRecordPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
