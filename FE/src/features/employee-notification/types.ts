export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface EmployeeNotification {
    id: number;
    code?: string | null;
    notification?: EntityRef | null;
    employee?: EntityRef | null;
    isRead: boolean;
    readAt?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface EmployeeNotificationPayload {
    notification?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    employee?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    isRead: boolean;
    readAt?: string | null;
    active?: boolean;
}

export type EmployeeNotificationSearchField = "code";

export type EmployeeNotificationActiveFilter = "all" | "true" | "false";

export interface EmployeeNotificationQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    isRead?: boolean;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
