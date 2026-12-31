import type { ReactNode } from "react";

import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
// import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";

export function AppProvider({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <TooltipProvider>
            <QueryProvider>
                <ThemeProvider defaultMode="system" defaultColorTheme="coffee">
                    {children}
                    {/* <Toaster richColors position="top-right" /> */}

                    <Toaster />
                </ThemeProvider>
            </QueryProvider>
        </TooltipProvider>

    );
}