import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    SysFile,
    SysFilePayload,
    SysFileQueryParams,
} from "../types";

const BASE_PATH = "/idx-sys-file-name";
const DEFAULT_SYS_FILE_QUERY: SysFileQueryParams = { page: 1, pageSize: 100 };

export const sysFileApi = {
    getAll: (params: SysFileQueryParams = DEFAULT_SYS_FILE_QUERY): Promise<PageResult<SysFile>> =>
        http.page<SysFile>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<SysFile> =>
        http.get<SysFile>(`${BASE_PATH}/${id}`),

    create: (payload: SysFilePayload): Promise<SysFile> =>
        http.post<SysFile, SysFilePayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: SysFilePayload): Promise<SysFile> =>
        http.put<SysFile, SysFilePayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
