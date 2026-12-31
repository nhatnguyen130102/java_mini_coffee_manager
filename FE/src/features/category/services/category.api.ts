import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Category,
    CategoryPayload,
    CategoryQueryParams,
} from "../types";

const BASE_PATH = "/categories";
const DEFAULT_CATEGORY_QUERY: CategoryQueryParams = { page: 1, pageSize: 100 };

export const categoryApi = {
    getAll: (params: CategoryQueryParams = DEFAULT_CATEGORY_QUERY): Promise<PageResult<Category>> =>
        http.page<Category>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Category> =>
        http.get<Category>(`${BASE_PATH}/${id}`),

    create: (payload: CategoryPayload): Promise<Category> =>
        http.post<Category, CategoryPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: CategoryPayload): Promise<Category> =>
        http.put<Category, CategoryPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
