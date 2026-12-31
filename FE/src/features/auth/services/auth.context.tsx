import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
    isAccessTokenValid,
    isRefreshTokenValid,
    tokenStorage,
} from "@/lib/token-storage";
import type { AuthResponse, LoginRequest, UserResponse } from "@/types/api.types";
import { authApi } from "./auth.api";

function hasValidSession(): boolean {
    return (
        isAccessTokenValid(tokenStorage.getAccessToken()) ||
        isRefreshTokenValid(tokenStorage.getRefreshToken())
    );
}

function getInitialToken(): string | null {
    if (!hasValidSession()) {
        if (
            tokenStorage.getAccessToken() !== null ||
            tokenStorage.getRefreshToken() !== null
        ) {
            tokenStorage.clearAuth();
        }
        return null;
    }
    return tokenStorage.getAccessToken();
}

interface AuthContextValue {
    user: UserResponse | null;
    token: string | null;
    isAuthenticated: boolean;
    setSession: (auth: AuthResponse) => void;
    login: (payload: LoginRequest) => Promise<AuthResponse>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const queryClient = useQueryClient();

    const [token, setToken] = useState<string | null>(() => getInitialToken());
    const [user, setUser] = useState<UserResponse | null>(() =>
        hasValidSession() ? tokenStorage.getUser() : null
    );

    const setSession = useCallback((auth: AuthResponse) => {
        tokenStorage.setAccessToken(auth.accessToken);
        if (auth.refreshToken) {
            tokenStorage.setRefreshToken(auth.refreshToken);
        }
        if (auth.user) {
            tokenStorage.setUser(auth.user);
        }
        setToken(auth.accessToken);
        setUser(auth.user ?? null);
    }, []);

    const login = useCallback(
        async (payload: LoginRequest) => {
            const auth = await authApi.login(payload);
            setSession(auth);
            return auth;
        },
        [setSession]
    );

    const logout = useCallback(() => {
        authApi.logout();
        setToken(null);
        setUser(null);
        queryClient.clear();
    }, [queryClient]);

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            token,
            isAuthenticated:
                isAccessTokenValid(token) ||
                isRefreshTokenValid(tokenStorage.getRefreshToken()),
            setSession,
            login,
            logout,
        }),
        [user, token, setSession, login, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside <AuthProvider>");
    }
    return ctx;
}
