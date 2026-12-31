export interface WorkShift {
    id: number;
    code?: string | null;
    name: string;
    startTime: string;
    endTime: string;
    breakMinutes?: number | null;
    shiftAllowance?: number | null;
    description?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface WorkShiftPayload {
    name: string;
    startTime: string;
    endTime: string;
    breakMinutes?: number | null;
    shiftAllowance?: number | null;
    description?: string | null;
    active?: boolean;
}

export type WorkShiftSearchField = "name" | "description";

export type WorkShiftActiveFilter = "all" | "true" | "false";

export interface WorkShiftQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    description?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
