import type { ApiResponse, PageResult, PaginationMeta } from "@/types/api.types";
import { apiClient, type RequestConfig } from "./api/axios";


async function unwrap<T>(promise: Promise<{ data: ApiResponse<T> }>): Promise<T> {
    const res = await promise;
    return res.data.data;
}

async function unwrapPage<T>(promise: Promise<{ data: ApiResponse<T[]> }>): Promise<PageResult<T>> {
    const res = await promise;
    const items = res.data.data ?? [];
    const fallbackMeta: PaginationMeta = {
        page: 1,
        pageSize: items.length || 10,
        totalElements: items.length,
        totalPages: items.length > 0 ? 1 : 0,
        hasNext: false,
        hasPrevious: false,
    };
    return {
        items,
        pagination: res.data.pagination ?? fallbackMeta,
    };
}

export function cleanQueryParams<T extends object>(
    params?: T | null
): Record<string, string | number | boolean> {
    const result: Record<string, string | number | boolean> = {};

    if (params == null) {
        return result;
    }

    for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null) continue;

        if (typeof value === "string") {
            const trimmed = value.trim();

            if (trimmed !== "") {
                result[key] = trimmed;
            }
        } else if (
            typeof value === "number" ||
            typeof value === "boolean"
        ) {
            result[key] = value;
        }
    }

    return result;
}

export const http = {
    // Chuẩn ApiResponse<T>
    get: <T>(url: string, config?: RequestConfig) =>
        unwrap<T>(apiClient.get<ApiResponse<T>>(url, config)),

    post: <T, B = unknown>(url: string, body?: B, config?: RequestConfig) =>
        unwrap<T>(apiClient.post<ApiResponse<T>>(url, body, config)),

    put: <T, B = unknown>(url: string, body?: B, config?: RequestConfig) =>
        unwrap<T>(apiClient.put<ApiResponse<T>>(url, body, config)),

    patch: <T, B = unknown>(url: string, body?: B, config?: RequestConfig) =>
        unwrap<T>(apiClient.patch<ApiResponse<T>>(url, body, config)),

    delete: <T = void>(url: string, config?: RequestConfig) =>
        unwrap<T>(apiClient.delete<ApiResponse<T>>(url, config)),

    // Chuẩn ApiResponse<List<T>> + PaginationMeta
    page: <T>(url: string, config?: RequestConfig) =>
        unwrapPage<T>(apiClient.get<ApiResponse<T[]>>(url, config)),

    // Dành cho endpoint trả trực tiếp (như AuthResponse) hoặc bọc ngoài
    raw: apiClient,
};