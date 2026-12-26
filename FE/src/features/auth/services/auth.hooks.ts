import { useMutation } from "@tanstack/react-query";

import type {
    ApiError,
    ApiResponse,
    AuthResponse,
    LoginRequest,
} from "@/types/api.types";

import { useAuth } from "./auth.context";
import { authApi, type RegisterPayload } from "./auth.api";

export function useLoginMutation() {
    const { setSession } = useAuth();

    return useMutation<
        AuthResponse,
        ApiError,
        LoginRequest
    >({
        mutationFn: (payload) => authApi.login(payload),

        onSuccess: (auth) => {
            setSession(auth);
        },
    });
}

export function useRegisterMutation() {
    return useMutation<
        ApiResponse<unknown>,
        ApiError,
        RegisterPayload
    >({
        mutationFn: (payload) => authApi.register(payload),
    });
}