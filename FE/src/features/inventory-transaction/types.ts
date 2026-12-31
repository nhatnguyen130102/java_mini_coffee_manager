export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface InventoryTransaction {
    id: number;
    code?: string | null;
    ingredient?: EntityRef | null;
    supplier?: EntityRef | null;
    performedBy?: EntityRef | null;
    transactionType: string;
    quantity: number;
    unitCost?: number | null;
    balanceAfter?: number | null;
    referenceCode?: string | null;
    transactionDate: string;
    note?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface InventoryTransactionPayload {
    ingredient?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    supplier?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    performedBy?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    transactionType: string;
    quantity: number;
    unitCost?: number | null;
    balanceAfter?: number | null;
    referenceCode?: string | null;
    transactionDate: string;
    note?: string | null;
    active?: boolean;
}

export type InventoryTransactionSearchField = "transactionType" | "referenceCode" | "note";

export type InventoryTransactionActiveFilter = "all" | "true" | "false";

export interface InventoryTransactionQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    transactionType?: string;
    referenceCode?: string;
    note?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
