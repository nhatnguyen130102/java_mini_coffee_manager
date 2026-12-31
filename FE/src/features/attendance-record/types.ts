export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface AttendanceRecord {
    id: number;
    code?: string | null;
    employee?: EntityRef | null;
    schedule?: EntityRef | null;
    workDate: string;
    checkInTime?: string | null;
    checkOutTime?: string | null;
    lateMinutes?: number | null;
    earlyLeaveMinutes?: number | null;
    overtimeHours?: number | null;
    status: string;
    note?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface AttendanceRecordPayload {
    employee?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    schedule?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    workDate: string;
    checkInTime?: string | null;
    checkOutTime?: string | null;
    lateMinutes?: number | null;
    earlyLeaveMinutes?: number | null;
    overtimeHours?: number | null;
    status: string;
    note?: string | null;
    active?: boolean;
}

export type AttendanceRecordSearchField = "status" | "note";

export type AttendanceRecordActiveFilter = "all" | "true" | "false";

export interface AttendanceRecordQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    status?: string;
    note?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
