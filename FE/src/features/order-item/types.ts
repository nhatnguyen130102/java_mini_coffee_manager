export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface OrderItem {
    id: number;
    code?: string | null;
    order?: EntityRef | null;
    product?: EntityRef | null;
    quantity: number;
    unitPrice: number;
    discountAmount?: number | null;
    lineTotal: number;
    note?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface OrderItemPayload {
    order?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    product?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    quantity: number;
    unitPrice: number;
    discountAmount?: number | null;
    lineTotal: number;
    note?: string | null;
    active?: boolean;
}

export type OrderItemSearchField = "note";

export type OrderItemActiveFilter = "all" | "true" | "false";

export interface OrderItemQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    note?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
