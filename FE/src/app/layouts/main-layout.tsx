import { Outlet } from "react-router";

import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";

import { Separator } from "@/components/ui/separator";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppFooter } from "@/components/layout/app-footer";
import { AppHeader } from "@/components/layout/app-header";



export function MainLayout() {
    return (
        <SidebarProvider>
            <AppSidebar />

            <SidebarInset className="min-w-0 flex-1 overflow-x-hidden">
                {/* Header */}
                <AppHeader />

                {/* Page Content */}
                <main className="w-full min-w-0 flex-1 overflow-x-hidden p-4 md:p-6">
                    <Outlet />
                </main>
                <AppFooter />
            </SidebarInset>
        </SidebarProvider>
    );
}