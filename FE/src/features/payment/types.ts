export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface Payment {
    id: number;
    code?: string | null;
    order?: EntityRef | null;
    paymentMethod: string;
    amount: number;
    paidAt?: string | null;
    transactionRef?: string | null;
    status: string;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface PaymentPayload {
    order?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    paymentMethod: string;
    amount: number;
    paidAt?: string | null;
    transactionRef?: string | null;
    status: string;
    active?: boolean;
}

export type PaymentSearchField = "paymentMethod" | "transactionRef" | "status";

export type PaymentActiveFilter = "all" | "true" | "false";

export interface PaymentQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    paymentMethod?: string;
    transactionRef?: string;
    status?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
