import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    User,
    UserPayload,
    UserQueryParams,
} from "../types";

const BASE_PATH = "/users";
const DEFAULT_USER_QUERY: UserQueryParams = { page: 1, pageSize: 100 };

export const userApi = {
    getAll: (params: UserQueryParams = DEFAULT_USER_QUERY): Promise<PageResult<User>> =>
        http.page<User>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<User> =>
        http.get<User>(`${BASE_PATH}/${id}`),

    create: (payload: UserPayload): Promise<User> =>
        http.post<User, UserPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: UserPayload): Promise<User> =>
        http.put<User, UserPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
