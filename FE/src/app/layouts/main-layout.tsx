import { Outlet } from "react-router";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppFooter } from "@/components/layout/app-footer";
import { AppHeader } from "@/components/layout/app-header";
import { useAuth } from "@/features/auth";

export function MainLayout() {
    const { user } = useAuth();

    return (
        <SidebarProvider>
            <AppSidebar permissions={user?.permissions} />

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
