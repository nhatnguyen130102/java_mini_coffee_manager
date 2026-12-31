export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface Order {
    id: number;
    code?: string | null;
    cashier?: EntityRef | null;
    orderTime: string;
    tableNumber?: string | null;
    orderType?: string | null;
    subtotal: number;
    discountAmount?: number | null;
    taxAmount?: number | null;
    totalAmount: number;
    status: string;
    note?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface OrderPayload {
    cashier?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    orderTime: string;
    tableNumber?: string | null;
    orderType?: string | null;
    subtotal: number;
    discountAmount?: number | null;
    taxAmount?: number | null;
    totalAmount: number;
    status: string;
    note?: string | null;
    active?: boolean;
}

export type OrderSearchField = "tableNumber" | "orderType" | "status" | "note";

export type OrderActiveFilter = "all" | "true" | "false";

export interface OrderQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    tableNumber?: string;
    orderType?: string;
    status?: string;
    note?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
