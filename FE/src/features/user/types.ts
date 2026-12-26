import type { Role } from "@/features/role";

/** Khớp với BE UserResponse (trả về từ GET /users/getAll) */
export interface User {
    id: number;
    username: string;
    email: string;
    phoneNumber?: string | null;
    fullName?: string | null;
    address?: string | null;
    active: boolean;
    createdAt?: string | null;
    roleName?: string | null;
    status?: string | null;
}

/** Khớp với BE User entity (trả về từ GET /users/{id}) */
export interface UserDetail extends User {
    code?: string | null;
    dateOfBirth?: string | null;
    role?: Pick<Role, "id" | "name" | "code"> | null;
    updatedAt?: string | null;
}

export interface CreateUserPayload {
    username: string;
    email: string;
    fullName: string;
    password: string;
    phoneNumber?: string | null;
    address?: string | null;
    roleId: number;
    active: boolean;
}

export type UpdateUserPayload = Omit<CreateUserPayload, "password"> & {
    password?: string;
};

export type UserSearchField = "fullName" | "username" | "email" | "phoneNumber";

export type UserActiveFilter = "all" | "true" | "false";

/** Khớp với BE UserFilter + BaseFilterVM + pagination params (1-based) */
export interface UserQueryParams {
    page: number;
    pageSize: number;
    username?: string;
    email?: string;
    fullName?: string;
    phoneNumber?: string;
    roleId?: number;
    status?: string;
    active?: boolean;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
