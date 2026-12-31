import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Position,
    PositionPayload,
    PositionQueryParams,
} from "../types";

const BASE_PATH = "/positions";
const DEFAULT_POSITION_QUERY: PositionQueryParams = { page: 1, pageSize: 100 };

export const positionApi = {
    getAll: (params: PositionQueryParams = DEFAULT_POSITION_QUERY): Promise<PageResult<Position>> =>
        http.page<Position>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Position> =>
        http.get<Position>(`${BASE_PATH}/${id}`),

    create: (payload: PositionPayload): Promise<Position> =>
        http.post<Position, PositionPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: PositionPayload): Promise<Position> =>
        http.put<Position, PositionPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
