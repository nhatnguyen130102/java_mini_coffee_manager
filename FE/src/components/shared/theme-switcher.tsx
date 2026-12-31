import { Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { COLOR_THEMES, useTheme } from "@/app/providers/theme-provider";


export function ThemeSwitcher() {
    const { mode, setMode, colorTheme, setColorTheme } = useTheme();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 cursor-pointer"
                    />
                }
            >
                <Palette className="h-4 w-4" />
                <span className="hidden sm:inline capitalize">{colorTheme}</span>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Bộ màu (Theme)</DropdownMenuLabel>
                    {COLOR_THEMES.map((item) => (
                        <DropdownMenuItem
                            key={item.id}
                            onClick={() => setColorTheme(item.id)}
                            className="flex items-center justify-between cursor-pointer"
                        >
                            <span className="flex items-center gap-2">
                                <span
                                    className="h-3.5 w-3.5 rounded-full border border-border shrink-0"
                                    style={{ backgroundColor: item.swatch }}
                                />
                                <span>{item.label}</span>
                            </span>
                            {colorTheme === item.id && <Check className="h-4 w-4" />}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                    <DropdownMenuLabel>Chế độ hiển thị</DropdownMenuLabel>
                    <DropdownMenuItem
                        onClick={() => setMode("light")}
                        className="flex items-center justify-between cursor-pointer"
                    >
                        <span className="flex items-center gap-2">
                            <Sun className="h-4 w-4" />
                            Sáng
                        </span>
                        {mode === "light" && <Check className="h-4 w-4" />}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => setMode("dark")}
                        className="flex items-center justify-between cursor-pointer"
                    >
                        <span className="flex items-center gap-2">
                            <Moon className="h-4 w-4" />
                            Tối
                        </span>
                        {mode === "dark" && <Check className="h-4 w-4" />}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => setMode("system")}
                        className="flex items-center justify-between cursor-pointer"
                    >
                        <span className="flex items-center gap-2">
                            <Monitor className="h-4 w-4" />
                            Hệ thống
                        </span>
                        {mode === "system" && <Check className="h-4 w-4" />}
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}