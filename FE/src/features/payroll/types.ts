export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface Payroll {
    id: number;
    code?: string | null;
    payrollMonth: number;
    payrollYear: number;
    periodStart: string;
    periodEnd: string;
    totalGross?: number | null;
    totalDeduction?: number | null;
    totalNet?: number | null;
    status: string;
    approvedAt?: string | null;
    approvedBy?: EntityRef | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface PayrollPayload {
    payrollMonth: number;
    payrollYear: number;
    periodStart: string;
    periodEnd: string;
    totalGross?: number | null;
    totalDeduction?: number | null;
    totalNet?: number | null;
    status: string;
    approvedAt?: string | null;
    approvedBy?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    active?: boolean;
}

export type PayrollSearchField = "status";

export type PayrollActiveFilter = "all" | "true" | "false";

export interface PayrollQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    status?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
