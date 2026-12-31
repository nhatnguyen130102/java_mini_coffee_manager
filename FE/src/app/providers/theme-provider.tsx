import { createContext, useContext, useEffect, useState } from "react";

export type ColorMode = "light" | "dark" | "system";
export type ColorTheme = "coffee" | "matcha" | "terracotta" | "navy" | "burgundy";

export const COLOR_THEMES: {
    id: ColorTheme;
    label: string;
    swatch: string;
}[] = [
        { id: "coffee", label: "Coffee & Cream", swatch: "#7c4a2d" },
        { id: "matcha", label: "Matcha & Cream", swatch: "#2f5d3a" },
        { id: "terracotta", label: "Slate & Terracotta", swatch: "#b5533c" },
        { id: "navy", label: "Midnight & Sand", swatch: "#1e3a5f" },
        { id: "burgundy", label: "Burgundy & Charcoal", swatch: "#6e1d2c" },
    ];

interface ThemeContextValue {
    mode: ColorMode;
    setMode: (mode: ColorMode) => void;
    colorTheme: ColorTheme;
    setColorTheme: (theme: ColorTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const MODE_STORAGE_KEY = "coffee-color-mode";
const THEME_STORAGE_KEY = "coffee-color-theme";

export function ThemeProvider({
    children,
    defaultMode = "system",
    defaultColorTheme = "coffee",
}: {
    children: React.ReactNode;
    defaultMode?: ColorMode;
    defaultColorTheme?: ColorTheme;
}) {
    const [mode, setModeState] = useState<ColorMode>(
        () => (localStorage.getItem(MODE_STORAGE_KEY) as ColorMode) || defaultMode
    );
    const [colorTheme, setColorThemeState] = useState<ColorTheme>(
        () =>
            (localStorage.getItem(THEME_STORAGE_KEY) as ColorTheme) || defaultColorTheme
    );

    useEffect(() => {
        const root = document.documentElement;
        root.dataset.theme = colorTheme;
    }, [colorTheme]);

    useEffect(() => {
        const root = document.documentElement;
        const media = window.matchMedia("(prefers-color-scheme: dark)");

        const applyMode = () => {
            const isDark =
                mode === "dark" || (mode === "system" && media.matches);
            root.classList.toggle("dark", isDark);
        };

        applyMode();

        if (mode === "system") {
            media.addEventListener("change", applyMode);
            return () => media.removeEventListener("change", applyMode);
        }
    }, [mode]);

    const setMode = (next: ColorMode) => {
        localStorage.setItem(MODE_STORAGE_KEY, next);
        setModeState(next);
    };

    const setColorTheme = (next: ColorTheme) => {
        localStorage.setItem(THEME_STORAGE_KEY, next);
        setColorThemeState(next);
    };

    return (
        <ThemeContext.Provider
            value={{ mode, setMode, colorTheme, setColorTheme }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error("useTheme phải được dùng bên trong ThemeProvider");
    }
    return ctx;
}