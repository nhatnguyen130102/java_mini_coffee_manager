import type { ReactNode } from "react";

import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export function AppProvider({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <TooltipProvider>
            <QueryProvider>
                <ThemeProvider defaultTheme="system" storageKey="coffee-theme">
                    {children}
                    <Toaster richColors position="top-right" />
                </ThemeProvider>
            </QueryProvider>
        </TooltipProvider>

    );
}