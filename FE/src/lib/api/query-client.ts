import { QueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

function shouldRetry(failureCount: number, error: unknown): boolean {
    const status = (error as AxiosError | undefined)?.response?.status;
    if (status && [400, 401, 403, 404, 422].includes(status)) {
        return false;
    }
    return failureCount < 1;
}

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            gcTime: 5 * 60_000,
            refetchOnWindowFocus: false,
            retry: shouldRetry,
        },
        mutations: {
            retry: false,
        },
    },
});