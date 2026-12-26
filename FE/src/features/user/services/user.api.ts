import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    CreateUserPayload,
    UpdateUserPayload,
    User,
    UserDetail,
    UserQueryParams,
} from "../types";

const BASE_PATH = "/users";

export const usersApi = {
    getAll: (params: UserQueryParams): Promise<PageResult<User>> =>
        http.page<User>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<UserDetail> =>
        http.get<UserDetail>(`${BASE_PATH}/${id}`),

    create: (payload: CreateUserPayload): Promise<User> =>
        http.post<User, CreateUserPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: UpdateUserPayload): Promise<UserDetail> =>
        http.put<UserDetail, UpdateUserPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
