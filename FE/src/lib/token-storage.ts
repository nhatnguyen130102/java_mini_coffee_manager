import type { UserResponse } from "@/types/api.types";

const ACCESS_TOKEN_KEY = "cm_access_token";
const REFRESH_TOKEN_KEY = "cm_refresh_token";
const USER_KEY = "cm_user";

function decodeJwtPayload(token: string): Record<string, unknown> | null {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    try {
        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
        const json = atob(padded);
        const parsed = JSON.parse(json);
        return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : null;
    } catch {
        return null;
    }
}

export function isAccessTokenValid(
    token: string | null
): token is string {
    if (!token?.trim()) return false;

    const payload = decodeJwtPayload(token);
    if (!payload) return false;

    if (typeof payload.exp !== "number") {
        return false;
    }

    return payload.exp * 1000 > Date.now();
}

export function isRefreshTokenValid(
    token: string | null
): token is string {
    return isAccessTokenValid(token);
}

export const tokenStorage = {
    getAccessToken(): string | null {
        return localStorage.getItem(ACCESS_TOKEN_KEY);
    },
    setAccessToken(token: string): void {
        localStorage.setItem(ACCESS_TOKEN_KEY, token);
    },
    getRefreshToken(): string | null {
        return localStorage.getItem(REFRESH_TOKEN_KEY);
    },
    setRefreshToken(token: string): void {
        localStorage.setItem(REFRESH_TOKEN_KEY, token);
    },
    clearAuth(): void {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
    },
    getUser(): UserResponse | null {
        const raw = localStorage.getItem(USER_KEY);
        if (!raw) return null;
        try {
            return JSON.parse(raw) as UserResponse;
        } catch {
            return null;
        }
    },
    setUser(user: UserResponse): void {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    },
};
