export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface User {
    id: number;
    code?: string | null;
    username: string;
    password: string;
    email: string;
    phoneNumber?: string | null;
    fullName?: string | null;
    address?: string | null;
    dateOfBirth?: string | null;
    status: string;
    role?: EntityRef | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
    roleId?: number | null;
    roleName?: string | null;
}

export interface UserPayload {
    username: string;
    email: string;
    phoneNumber?: string | null;
    fullName?: string | null;
    address?: string | null;
    dateOfBirth?: string | null;
    role?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    active?: boolean;
    password?: string;
}

export type UserSearchField = "username" | "email" | "phoneNumber" | "fullName" | "address" | "status";

export type UserActiveFilter = "all" | "true" | "false";

export interface UserQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    username?: string;
    email?: string;
    phoneNumber?: string;
    fullName?: string;
    address?: string;
    status?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
