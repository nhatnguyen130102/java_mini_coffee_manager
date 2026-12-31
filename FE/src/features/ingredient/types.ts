export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface Ingredient {
    id: number;
    code?: string | null;
    name: string;
    unit: string;
    stockQuantity: number;
    minStockLevel?: number | null;
    unitCost?: number | null;
    supplier?: EntityRef | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface IngredientPayload {
    name: string;
    unit: string;
    stockQuantity: number;
    minStockLevel?: number | null;
    unitCost?: number | null;
    supplier?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    active?: boolean;
}

export type IngredientSearchField = "name" | "unit";

export type IngredientActiveFilter = "all" | "true" | "false";

export interface IngredientQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    unit?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
