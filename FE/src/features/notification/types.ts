export interface Notification {
    id: number;
    code?: string | null;
    title: string;
    content: string;
    type?: string | null;
    referenceId?: number | null;
    publishedAt?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface NotificationPayload {
    title: string;
    content: string;
    type?: string | null;
    referenceId?: number | null;
    publishedAt?: string | null;
    active?: boolean;
}

export type NotificationSearchField = "title" | "content" | "type";

export type NotificationActiveFilter = "all" | "true" | "false";

export interface NotificationQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    title?: string;
    content?: string;
    type?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
