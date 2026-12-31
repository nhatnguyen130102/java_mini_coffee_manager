export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface Employee {
    id: number;
    code?: string | null;
    user?: EntityRef | null;
    position?: EntityRef | null;
    fullName: string;
    phoneNumber?: string | null;
    hireDate: string;
    terminationDate?: string | null;
    salaryType?: string | null;
    baseSalary?: number | null;
    status: string;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface EmployeePayload {
    user?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    position?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    fullName: string;
    phoneNumber?: string | null;
    hireDate: string;
    terminationDate?: string | null;
    salaryType?: string | null;
    baseSalary?: number | null;
    status: string;
    active?: boolean;
}

export type EmployeeSearchField = "fullName" | "phoneNumber" | "salaryType" | "status";

export type EmployeeActiveFilter = "all" | "true" | "false";

export interface EmployeeQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    fullName?: string;
    phoneNumber?: string;
    salaryType?: string;
    status?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
