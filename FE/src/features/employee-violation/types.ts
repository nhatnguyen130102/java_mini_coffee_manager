export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface EmployeeViolation {
    id: number;
    code?: string | null;
    employee?: EntityRef | null;
    violationDate: string;
    violationType: string;
    penaltyAmount?: number | null;
    description?: string | null;
    status: string;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface EmployeeViolationPayload {
    employee?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    violationDate: string;
    violationType: string;
    penaltyAmount?: number | null;
    description?: string | null;
    status: string;
    active?: boolean;
}

export type EmployeeViolationSearchField = "violationType" | "description" | "status";

export type EmployeeViolationActiveFilter = "all" | "true" | "false";

export interface EmployeeViolationQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    violationType?: string;
    description?: string;
    status?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
