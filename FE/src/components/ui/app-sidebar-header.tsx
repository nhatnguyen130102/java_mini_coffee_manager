import { Coffee, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { SidebarHeader, useSidebar } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

export function AppSidebarHeader() {
    const { open, isMobile, toggleSidebar } = useSidebar();
    const expanded = open || isMobile;

    return (
        <SidebarHeader className="h-14 justify-center border-b px-2 py-0">
            <div
                className={`flex h-full min-w-0 items-center transition-all duration-200 ${expanded ? "justify-between gap-2" : "justify-center"
                    }`}
            >
                {expanded && (
                    <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden px-2">
                        <Coffee className="size-5 shrink-0 text-primary" />
                        <span className="truncate whitespace-nowrap text-sm font-semibold">
                            Coffee Manager
                        </span>
                    </div>
                )}

                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0"
                    onClick={toggleSidebar}
                    aria-label={expanded ? "Thu gọn sidebar" : "Mở sidebar"}
                >
                    {expanded ? (
                        <PanelLeftClose className="size-4" />
                    ) : (
                        <PanelLeftOpen className="size-4" />
                    )}
                </Button>
            </div>
        </SidebarHeader>
    );
}