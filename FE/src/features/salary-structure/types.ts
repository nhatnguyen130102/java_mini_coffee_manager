export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface SalaryStructure {
    id: number;
    code?: string | null;
    employee?: EntityRef | null;
    baseSalary: number;
    hourlyRate?: number | null;
    overtimeRate?: number | null;
    allowance?: number | null;
    insuranceDeduction?: number | null;
    effectiveFrom: string;
    effectiveTo?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface SalaryStructurePayload {
    employee?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    baseSalary: number;
    hourlyRate?: number | null;
    overtimeRate?: number | null;
    allowance?: number | null;
    insuranceDeduction?: number | null;
    effectiveFrom: string;
    effectiveTo?: string | null;
    active?: boolean;
}

export type SalaryStructureSearchField = "code";

export type SalaryStructureActiveFilter = "all" | "true" | "false";

export interface SalaryStructureQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
