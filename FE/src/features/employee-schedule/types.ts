export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface EmployeeSchedule {
    id: number;
    code?: string | null;
    employee?: EntityRef | null;
    workShift?: EntityRef | null;
    workDate: string;
    status: string;
    note?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface EmployeeSchedulePayload {
    employee?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    workShift?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    workDate: string;
    status: string;
    note?: string | null;
    active?: boolean;
}

export type EmployeeScheduleSearchField = "status" | "note";

export type EmployeeScheduleActiveFilter = "all" | "true" | "false";

export interface EmployeeScheduleQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    status?: string;
    note?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
