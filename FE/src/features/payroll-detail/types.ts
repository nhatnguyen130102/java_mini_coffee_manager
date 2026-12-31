export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface PayrollDetail {
    id: number;
    code?: string | null;
    payroll?: EntityRef | null;
    employee?: EntityRef | null;
    workDays?: number | null;
    overtimeHours?: number | null;
    baseSalary: number;
    allowance?: number | null;
    overtimePay?: number | null;
    rewardAmount?: number | null;
    violationDeduction?: number | null;
    insuranceDeduction?: number | null;
    grossSalary: number;
    netSalary: number;
    note?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface PayrollDetailPayload {
    payroll?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    employee?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    workDays?: number | null;
    overtimeHours?: number | null;
    baseSalary: number;
    allowance?: number | null;
    overtimePay?: number | null;
    rewardAmount?: number | null;
    violationDeduction?: number | null;
    insuranceDeduction?: number | null;
    grossSalary: number;
    netSalary: number;
    note?: string | null;
    active?: boolean;
}

export type PayrollDetailSearchField = "note";

export type PayrollDetailActiveFilter = "all" | "true" | "false";

export interface PayrollDetailQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    note?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
