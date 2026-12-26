import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Ingredient,
    IngredientPayload,
    IngredientQueryParams,
} from "../types";

const BASE_PATH = "/ingredients";

export const ingredientApi = {
    getAll: (params: IngredientQueryParams): Promise<PageResult<Ingredient>> =>
        http.page<Ingredient>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Ingredient> =>
        http.get<Ingredient>(`${BASE_PATH}/${id}`),

    create: (payload: IngredientPayload): Promise<Ingredient> =>
        http.post<Ingredient, IngredientPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: IngredientPayload): Promise<Ingredient> =>
        http.put<Ingredient, IngredientPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
