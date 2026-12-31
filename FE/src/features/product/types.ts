export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface Product {
    id: number;
    code?: string | null;
    category?: EntityRef | null;
    name: string;
    price: number;
    costPrice?: number | null;
    unit?: any;
    imageUrl?: string | null;
    description?: string | null;
    isAvailable: boolean;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
    unitId: number;
}

export interface ProductPayload {
    category?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    name: string;
    price: number;
    costPrice?: number | null;
    unit?: string | null;
    imageUrl?: string | null;
    description?: string | null;
    isAvailable: boolean;
    active?: boolean;
}

export type ProductSearchField = "name" | "unit" | "imageUrl" | "description" | "category" | "code";

export type ProductActiveFilter = "all" | "true" | "false";

export interface ProductQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    unit?: string;
    imageUrl?: string;
    description?: string;
    isAvailable?: boolean;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
