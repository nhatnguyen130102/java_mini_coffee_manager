import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    ProductRecipe,
    ProductRecipePayload,
    ProductRecipeQueryParams,
} from "../types";

const BASE_PATH = "/product-recipes";
const DEFAULT_PRODUCT_RECIPE_QUERY: ProductRecipeQueryParams = { page: 1, pageSize: 100 };

export const productRecipeApi = {
    getAll: (params: ProductRecipeQueryParams = DEFAULT_PRODUCT_RECIPE_QUERY): Promise<PageResult<ProductRecipe>> =>
        http.page<ProductRecipe>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<ProductRecipe> =>
        http.get<ProductRecipe>(`${BASE_PATH}/${id}`),

    create: (payload: ProductRecipePayload): Promise<ProductRecipe> =>
        http.post<ProductRecipe, ProductRecipePayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: ProductRecipePayload): Promise<ProductRecipe> =>
        http.put<ProductRecipe, ProductRecipePayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
