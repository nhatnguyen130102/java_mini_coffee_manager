export interface PaginationMeta {
    page: number; // 1-based từ API
    pageSize: number;
    totalElements: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    pagination?: PaginationMeta;
}

export interface PageResult<T> {
    items: T[];
    pagination: PaginationMeta;
}

export type UserPermissionMap = Record<string, Record<string, boolean>>;

export interface UserResponse {
    id: number;
    username: string;
    email?: string;
    fullName?: string;
    role?: string;
    roleName?: string;
    permissions?: UserPermissionMap | null;
}

export interface AuthResponse {
    accessToken: string;
    refreshToken: string | null;
    tokenType: string; // "Bearer"
    expiresIn: number;
    user: UserResponse;
}

export interface LoginRequest {
    usernameOrEmail: string;
    password: string;
}

export class ApiError extends Error {
    readonly status?: number;
    readonly code?: string;
    readonly raw?: unknown;

    constructor(message: string, opts?: { status?: number; code?: string; raw?: unknown }) {
        super(message);
        this.name = "ApiError";
        this.status = opts?.status;
        this.code = opts?.code;
        this.raw = opts?.raw;
    }
}