import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown, Coffee } from "lucide-react";

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    SidebarTrigger,
    useSidebar,
} from "@/components/ui/sidebar";

import { getVisibleNavigation, type NavigationGroup } from "@/config/navigation";
import type { UserPermissionMap } from "@/types/api.types";

interface Props {
    group: NavigationGroup;
    pathname: string;
}

function isRouteActive(pathname: string, url: string) {
    return pathname === url || pathname.startsWith(`${url}/`);
}

interface AppSidebarProps {
    permissions?: UserPermissionMap | null;
}

export function NavigationGroupItem({
    group,
    pathname,
}: Props) {
    const { state, setOpen } = useSidebar();

    const isCollapsed = state === "collapsed";

    const hasActiveItem = group.items.some((item) =>
        isRouteActive(pathname, item.url)
    );

    const [groupOpen, setGroupOpen] = useState(hasActiveItem);

    useEffect(() => {
        if (hasActiveItem) {
            setGroupOpen(true);
        }
    }, [hasActiveItem]);

    const GroupIcon = group.icon;

    return (
        <SidebarGroup className="px-4">
            {isCollapsed ? (
                // Sidebar collapsed: chỉ hiện icon nhóm
                <SidebarMenu className="flex gap-1">
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            tooltip={group.title}
                            onClick={() => setOpen(true)}
                            isActive={hasActiveItem}
                        >
                            <GroupIcon className="size-4" />
                            <span>{group.title}</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            ) : (
                // Sidebar expanded: hiện menu con
                <Collapsible
                    open={groupOpen}
                    onOpenChange={setGroupOpen}
                >
                    <CollapsibleTrigger
                        className="
                            flex w-full items-center
                            gap-2 rounded-md px-2 py-2
                            text-sm font-medium
                            hover:bg-sidebar-accent
                            hover:text-sidebar-accent-foreground
                            mb-1
                        "
                    >
                        <GroupIcon className="size-4" />

                        <span className="flex-1 text-left">
                            {group.title}
                        </span>

                        <ChevronDown
                            className={`size-4 transition-transform ${groupOpen ? "rotate-180" : ""
                                }`}
                        />
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                        <SidebarGroupContent>
                            <SidebarMenu className="ml-2 border-l pl-3 pr-2">
                                {group.items.map((item) => {
                                    const active = isRouteActive(
                                        pathname,
                                        item.url
                                    );

                                    const Icon = item.icon;

                                    return (
                                        <SidebarMenuItem key={item.url}>
                                            <SidebarMenuButton
                                                render={
                                                    <Link to={item.url} />
                                                }
                                                isActive={active}
                                                tooltip={item.title}
                                            >
                                                <Icon className="size-4" />

                                                <span>{item.title}</span>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    );
                                })}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </CollapsibleContent>
                </Collapsible>
            )}
        </SidebarGroup>
    );
}
export function AppSidebar({
    permissions,
}: AppSidebarProps) {
    const location = useLocation();

    const groups = getVisibleNavigation(permissions);

    return (
        <Sidebar
            collapsible="icon"
            style={{
                "--sidebar-width": "280px",
                "--sidebar-width-icon": "64px",
            } as React.CSSProperties}
        >
            {/* Header */}
            <SidebarHeader className="h-16 shrink-0 border-b px-3 py-2">
                <SidebarMenu className="flex h-full justify-center">
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            render={<Link to="/dashboard" />}
                            size="lg"
                            tooltip="Coffee Manager"
                            className="
        h-12 w-full gap-3 px-2
        group-data-[collapsible=icon]:!size-10
        group-data-[collapsible=icon]:!p-1
    "
                        >
                            {/* Logo */}
                            <div
                                className="
                        flex aspect-square size-8 shrink-0
                        items-center justify-center
                        rounded-lg
                        bg-primary text-primary-foreground
                    "
                            >
                                <Coffee className="size-4" />
                            </div>

                            {/* Brand text */}
                            <div
                                className="
                        grid min-w-0 flex-1
                        text-left text-sm leading-tight
                        group-data-[collapsible=icon]:hidden
                    "
                            >
                                <span className="truncate font-semibold">
                                    Coffee Manager
                                </span>

                                <span className="truncate text-xs text-muted-foreground">
                                    Management System
                                </span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            {/* Navigation */}
            <SidebarContent>
                {groups.map((group) => (
                    <NavigationGroupItem
                        key={group.title}
                        group={group}
                        pathname={location.pathname}
                    />
                ))}
            </SidebarContent>

            {/* Footer */}
            <SidebarFooter className="border-t">
                <div className="px-2 py-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                    Coffee Manager © 2026
                </div>
            </SidebarFooter>

            {/* <SidebarRail /> */}
        </Sidebar>
    );
}