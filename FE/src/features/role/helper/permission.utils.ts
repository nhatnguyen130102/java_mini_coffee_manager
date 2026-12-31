import {
    ACTIONS,
    type PermissionAction,
    type PermissionMap,
    type SidebarItem,
} from "../types";

function getActionValue(
    actionMap: Partial<Record<string, boolean>> | undefined,
    action: PermissionAction
): boolean {
    if (!actionMap) return false;
    if (actionMap["*"] === true) return true;
    return (
        actionMap[action] === true ||
        actionMap[action.toUpperCase()] === true ||
        actionMap[action.toLowerCase()] === true
    );
}

function findModulePermissions(
    permissions: PermissionMap,
    code: string
): Partial<Record<string, boolean>> | undefined {
    const direct = permissions[code];
    if (direct) return direct;

    const upper = code.trim().toUpperCase();
    if (permissions[upper]) return permissions[upper];

    // Fallback cho dữ liệu cũ lưu theo URL số nhiều (USERS -> USER, CATEGORIES -> CATEGORY)
    for (const [key, val] of Object.entries(permissions)) {
        if (!val) continue;
        const normalizedKey = key.trim().toUpperCase();
        if (
            normalizedKey === upper ||
            normalizedKey === `${upper}S` ||
            (upper.endsWith("Y") &&
                normalizedKey === `${upper.slice(0, -1)}IES`)
        ) {
            return val;
        }
    }

    return undefined;
}

export function hasPermission(
    permissions: PermissionMap,
    code: string,
    action: PermissionAction
): boolean {
    if (getActionValue(permissions["*"], action)) {
        return true;
    }

    const module = findModulePermissions(permissions, code);
    return getActionValue(module, action);
}

export function hasAllPermissions(
    permissions: PermissionMap,
    code: string
): boolean {
    return ACTIONS.every((action) =>
        hasPermission(permissions, code, action)
    );
}

function expandGlobalWildcardIfNeeded(
    permissions: PermissionMap,
    allCodes: string[]
): PermissionMap {
    const wildcard = permissions["*"];
    if (!wildcard) return permissions;

    const rest: PermissionMap = { ...permissions };
    delete rest["*"];

    const expandedActions = Object.fromEntries(
        ACTIONS.map((act) => [act, getActionValue(wildcard, act)])
    );

    for (const itemCode of allCodes) {
        if (!rest[itemCode]) {
            rest[itemCode] = { ...expandedActions };
        }
    }

    return rest;
}

function readModuleState(
    module: Partial<Record<string, boolean>> | undefined
): Record<string, boolean> {
    return Object.fromEntries(
        ACTIONS.map((act) => [act, getActionValue(module, act)])
    );
}

export function togglePermission(
    permissions: PermissionMap,
    code: string,
    action: PermissionAction,
    checked: boolean,
    allCodes: string[] = []
): PermissionMap {
    const base = !checked
        ? expandGlobalWildcardIfNeeded(permissions, allCodes)
        : permissions;

    const next = readModuleState(findModulePermissions(base, code));
    next[action] = checked;

    return {
        ...base,
        [code]: next,
    };
}

export function toggleAllPermissions(
    permissions: PermissionMap,
    code: string,
    checked: boolean,
    allCodes: string[] = []
): PermissionMap {
    const base = !checked
        ? expandGlobalWildcardIfNeeded(permissions, allCodes)
        : permissions;

    return {
        ...base,
        [code]: Object.fromEntries(
            ACTIONS.map((action) => [action, checked])
        ),
    };
}

export function flattenSidebar(
    items: SidebarItem[]
): SidebarItem[] {
    return items.flatMap((item) => [
        item,
        ...flattenSidebar(item.children ?? []),
    ]);
}
