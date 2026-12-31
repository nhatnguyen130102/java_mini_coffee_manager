export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface ProductRecipe {
    id: number;
    code?: string | null;
    product?: EntityRef | null;
    ingredient?: EntityRef | null;
    quantityRequired: number;
    unit?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface ProductRecipePayload {
    product?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    ingredient?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    quantityRequired: number;
    unit?: string | null;
    active?: boolean;
}

export type ProductRecipeSearchField = "unit";

export type ProductRecipeActiveFilter = "all" | "true" | "false";

export interface ProductRecipeQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    unit?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
