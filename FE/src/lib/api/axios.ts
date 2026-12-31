import axios, {
    AxiosError,
    type AxiosRequestConfig,
    type InternalAxiosRequestConfig,
} from "axios";
import { ApiError, type ApiResponse, type AuthResponse } from "@/types/api.types";
import { tokenStorage } from "../token-storage";
import { apiErrorManager } from "./api-error-manager";

const BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/admin/api";

export const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 15_000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Gắn Bearer token cho mọi request (trừ khi caller bật skipAuth)
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig & { skipAuth?: boolean }) => {
        if (!config.skipAuth) {
            const token = tokenStorage.getAccessToken();
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    }
);

type RetriableRequestConfig = InternalAxiosRequestConfig & {
    skipAuth?: boolean;
    _retry?: boolean;
};

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
    const refreshToken = tokenStorage.getRefreshToken();
    if (!refreshToken) return null;

    if (!refreshPromise) {
        refreshPromise = axios
            .post<AuthResponse | ApiResponse<AuthResponse>>(
                `${BASE_URL}/auth/refresh`,
                { refreshToken },
                {
                    timeout: 15_000,
                    headers: { "Content-Type": "application/json" },
                }
            )
            .then((res) => {
                const payload = res.data;
                const data =
                    "accessToken" in payload &&
                    typeof payload.accessToken === "string"
                        ? payload
                        : (payload as ApiResponse<AuthResponse>).data;

                if (!data?.accessToken) {
                    return null;
                }

                tokenStorage.setAccessToken(data.accessToken);
                if (data.refreshToken) {
                    tokenStorage.setRefreshToken(data.refreshToken);
                }
                if (data.user) {
                    tokenStorage.setUser(data.user);
                }

                return data.accessToken;
            })
            .catch(() => null)
            .finally(() => {
                refreshPromise = null;
            });
    }

    return refreshPromise;
}

apiClient.interceptors.response.use(
    // ==============================
    // RESPONSE SUCCESS
    // ==============================
    (response) => {
        const body = response.data;

        // HTTP 200 nhưng Backend trả success = false
        if (
            body &&
            typeof body === "object" &&
            "success" in body &&
            body.success === false
        ) {
            const errBody = body as ApiResponse<null>;

            return Promise.reject(
                new ApiError(errBody.message || "Yêu cầu thất bại.", {
                    status: response.status,
                    raw: body,
                })
            );
        }

        return response;
    },

    // ==============================
    // RESPONSE ERROR
    // ==============================
    async (error: AxiosError<ApiResponse<unknown>>) => {
        const status = error.response?.status;
        const serverMessage = error.response?.data?.message;
        const originalConfig = error.config as RetriableRequestConfig | undefined;
        const url = originalConfig?.url ?? "";

        const isAuthEndpoint =
            url.includes("/auth/login") ||
            url.includes("/auth/register") ||
            url.includes("/auth/refresh");

        // ==============================
        // 401 - AUTO REFRESH TOKEN
        // ==============================
        if (status === 401 && !isAuthEndpoint && originalConfig) {
            if (!originalConfig._retry && tokenStorage.getRefreshToken()) {
                originalConfig._retry = true;
                const newAccessToken = await refreshAccessToken();

                if (newAccessToken) {
                    originalConfig.headers.Authorization = `Bearer ${newAccessToken}`;
                    return apiClient(originalConfig);
                }
            }

            tokenStorage.clearAuth();

            if (window.location.pathname !== "/login") {
                apiErrorManager.show({
                    status: 401,
                    title: "Phiên đăng nhập hết hạn",
                    message:
                        "Phiên đăng nhập của bạn đã hết hạn. Vui lòng đăng nhập lại để tiếp tục.",
                    redirectTo: "/login",
                });
            }
        }

        // ==============================
        // 403 - FORBIDDEN
        // ==============================
        if (status === 403) {
            apiErrorManager.show({
                status: 403,
                title: "Không có quyền truy cập",
                message: "Bạn không có quyền thực hiện thao tác này.",
                redirectTo: "/dashboard",
            });
        }

        // ==============================
        // ERROR MESSAGE
        // ==============================
        let message: string;

        switch (status) {
            case 400:
                message = serverMessage || "Dữ liệu yêu cầu không hợp lệ.";
                break;

            case 401:
                message =
                    serverMessage ||
                    "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
                break;

            case 403:
                message =
                    serverMessage ||
                    "Bạn không có quyền thực hiện thao tác này.";
                break;

            case 404:
                message = serverMessage || "Không tìm thấy dữ liệu yêu cầu.";
                break;

            case 409:
                message =
                    serverMessage || "Dữ liệu đã tồn tại hoặc xảy ra xung đột.";
                break;

            case 422:
                message = serverMessage || "Dữ liệu không hợp lệ.";
                break;

            case 500:
                message = serverMessage || "Máy chủ gặp lỗi. Vui lòng thử lại.";
                break;

            case 502:
            case 503:
            case 504:
                message =
                    serverMessage || "Máy chủ tạm thời không khả dụng.";
                break;

            default:
                message =
                    serverMessage ||
                    error.message ||
                    "Không thể kết nối tới máy chủ.";
                break;
        }

        return Promise.reject(
            new ApiError(message, {
                status,
                code: error.code,
                raw: error.response?.data,
            })
        );
    }
);

export type RequestConfig = AxiosRequestConfig & { skipAuth?: boolean };
