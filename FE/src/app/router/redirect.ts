import type { Location } from "react-router";
import { ROUTES } from "./route-paths";

const AUTH_PATHS = new Set<string>([ROUTES.LOGIN, "/register"]);

function extractPathFromState(state: unknown): string | null {
    if (!state || typeof state !== "object" || !("from" in state)) {
        return null;
    }

    const from = (state as { from?: unknown }).from;
    if (typeof from === "string") {
        return from;
    }

    if (from && typeof from === "object" && "pathname" in from) {
        const loc = from as Partial<Location>;
        if (typeof loc.pathname === "string") {
            return `${loc.pathname}${loc.search ?? ""}${loc.hash ?? ""}`;
        }
    }

    return null;
}

export function getSafeRedirectPath(
    state: unknown,
    fallback: string = ROUTES.DASHBOARD
): string {
    const raw = extractPathFromState(state);
    if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
        return fallback;
    }

    const pathname = raw.split(/[?#]/, 1)[0];
    if (AUTH_PATHS.has(pathname)) {
        return fallback;
    }

    return raw;
}
