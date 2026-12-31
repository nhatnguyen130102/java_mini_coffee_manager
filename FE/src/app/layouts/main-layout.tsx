import { Outlet } from "react-router";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppFooter } from "@/components/layout/app-footer";
import { AppHeader } from "@/components/layout/app-header";
import { useAuth } from "@/features/auth";
import { SidebarToggle } from "@/components/ui/sidebar-toggle";
import type { CSSProperties } from "react";

export function MainLayout() {
    const { user } = useAuth();

    return (
        <SidebarProvider
            style={{
                "--sidebar-width": "280px",
                "--sidebar-width-icon": "64px",
            } as CSSProperties}
        >
            <AppSidebar permissions={user?.permissions} />
            <SidebarToggle />
            <SidebarInset className="min-w-0 flex-1 overflow-x-hidden">
                <AppHeader />

                <main className="w-full min-w-0 flex-1 overflow-x-hidden p-4 md:p-6">
                    <Outlet />
                </main>
                <AppFooter />
            </SidebarInset>
        </SidebarProvider>
    );
}
