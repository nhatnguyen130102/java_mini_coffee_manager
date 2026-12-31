import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";

export function SidebarToggle() {
    const { state, isMobile } = useSidebar();

    if (isMobile) return null;

    return (
        <SidebarTrigger
            className="
                fixed top-5 z-50
                size-7 rounded-full border
                bg-background shadow-sm
                hover:bg-accent
                transition-[left,background-color]
                duration-300
            "
            style={{
                left:
                    state === "expanded"
                        ? "calc(var(--sidebar-width) - 14px)"
                        : "calc(var(--sidebar-width-icon) - 14px)",
            }}
        />
    );
}