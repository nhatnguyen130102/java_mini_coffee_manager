import { http } from "@/lib/http";
import { tokenStorage } from "@/lib/token-storage";

import type {
    ApiResponse,
    AuthResponse,
    LoginRequest,
} from "@/types/api.types";

import type { RegisterFormValues } from "./register.schema";

export type RegisterPayload = Omit<
    RegisterFormValues,
    "confirmPassword"
>;

function isAuthResponse(
    payload: AuthResponse | ApiResponse<AuthResponse>
): payload is AuthResponse {
    return (
        "accessToken" in payload &&
        typeof payload.accessToken === "string"
    );
}

export const authApi = {
    async login(payload: LoginRequest): Promise<AuthResponse> {
        const res = await http.raw.post<
            AuthResponse | ApiResponse<AuthResponse>
        >(
            "/auth/login",
            payload,
            { skipAuth: true } as never
        );

        const data = isAuthResponse(res.data)
            ? res.data
            : res.data.data;

        tokenStorage.setAccessToken(data.accessToken);
        if (data.refreshToken) {
            tokenStorage.setRefreshToken(data.refreshToken);
        }

        if (data.user) {
            tokenStorage.setUser(data.user);
        }

        return data;
    },

    async register(
        payload: RegisterPayload
    ): Promise<ApiResponse<unknown>> {
        const res = await http.raw.post<ApiResponse<unknown>>(
            "/auth/register",
            payload,
            { skipAuth: true } as never
        );

        return res.data;
    },

    logout(): void {
        tokenStorage.clearAuth();
    },
};