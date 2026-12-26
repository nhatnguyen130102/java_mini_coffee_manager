import { AuthProvider } from "@/features/auth";
import { queryClient } from "@/lib/api/query-client";
import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode, type ReactNode } from "react";


export function QueryProvider({
    children,
}: {
    children: ReactNode;
}) {
    // const [queryClient] = useState(
    //     () =>
    //         new QueryClient({
    //             defaultOptions: {
    //                 queries: {
    //                     staleTime: 60_000,
    //                     retry: 1,
    //                     refetchOnWindowFocus: false,
    //                 },
    //             },
    //         })
    // );

    return (
        <StrictMode>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </QueryClientProvider>
        </StrictMode>
    );
}