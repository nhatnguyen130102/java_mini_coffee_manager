import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/app/providers/theme-provider";
import { DropdownMenuIcons } from "../ui/dropdown-menu-icons";
import { useNavigate } from "react-router";
import { useAuth } from "@/features/auth";

export function AppHeader() {
    const { theme, setTheme } = useTheme();
    const { logout } = useAuth();
    const navigate = useNavigate();
    function onPersonal(): void {
        console.log("Đã bấm nút Tài khoản");
    }

    function handleLogout(): void {
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <header className="sticky top-0 z-10 flex h-14 w-full shrink-0 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:px-6">
            <div className="flex min-w-0 items-center gap-3">
                {/* Chỉ hiển thị trên mobile */}
                <div className="flex items-center gap-2 md:hidden">
                    <SidebarTrigger className="size-8" />
                    <Separator orientation="vertical" className="h-10" />
                </div>

                <div className="truncate text-[16px] font-semibold md:text-[20px] text-primary">
                    Coffee Manager
                </div>
            </div>

            <div>
                <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0"
                    aria-label="Đổi giao diện sáng tối"
                    onClick={() =>
                        setTheme(theme === "dark" ? "light" : "dark")
                    }
                >
                    {theme === "dark" ? (
                        <Sun className="size-4" />
                    ) : (
                        <Moon className="size-4" />
                    )}
                </Button>

                <DropdownMenuIcons
                    // src={""}
                    // alt={"Tài khoản"}
                    // fallback="QN"
                    // size={4}
                    onAccount={() => onPersonal()}
                    onSignOut={handleLogout}
                />

            </div>
        </header>
    );
}