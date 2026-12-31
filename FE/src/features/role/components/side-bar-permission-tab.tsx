import React, { useMemo, useState } from "react";
import { Save, ShieldCheck } from "lucide-react";
import { toast } from "@/lib/toast";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    flattenSidebar,
    togglePermission,
    toggleAllPermissions,
    hasPermission,
    hasAllPermissions,
} from "../helper/permission.utils";
import { useUpdateRolePermissions } from "../services/role.mutations";
import { useRoles } from "../services/role.queries";
import { ACTION_LABELS, type SidebarItem, type PermissionMap, ACTIONS } from "../types";


interface Props {
    sidebarItems: SidebarItem[];
}

export default function SidebarPermissionTab({
    sidebarItems,
}: Props) {
    const [selectedRoleId, setSelectedRoleId] =
        useState<number | null>(null);

    const [draftPermissions, setDraftPermissions] = useState<{
        roleId: number;
        permissions: PermissionMap;
    } | null>(null);

    const { data: rolesData } = useRoles({ page: 1, pageSize: 100 });

    const updatePermissions = useUpdateRolePermissions();

    const roles = useMemo(() => rolesData?.items ?? [], [rolesData]);

    const allSidebarCodes = useMemo(
        () => flattenSidebar(sidebarItems).map((item) => item.code),
        [sidebarItems]
    );

    const selectedRole = useMemo(
        () =>
            roles.find(
                (role) => role.id === selectedRoleId
            ),
        [roles, selectedRoleId]
    );

    const permissions = useMemo<PermissionMap>(() => {
        if (
            selectedRoleId !== null &&
            draftPermissions?.roleId === selectedRoleId
        ) {
            return draftPermissions.permissions;
        }
        return selectedRole?.permissions ?? {};
    }, [draftPermissions, selectedRoleId, selectedRole]);

    const handlePermissionChange = (
        code: string,
        action: (typeof ACTIONS)[number],
        checked: boolean
    ) => {
        if (selectedRoleId === null) return;
        const base =
            draftPermissions?.roleId === selectedRoleId
                ? draftPermissions.permissions
                : structuredClone(selectedRole?.permissions ?? {});
        setDraftPermissions({
            roleId: selectedRoleId,
            permissions: togglePermission(
                base,
                code,
                action,
                checked,
                allSidebarCodes
            ),
        });
    };

    const handleAllChange = (
        code: string,
        checked: boolean
    ) => {
        if (selectedRoleId === null) return;
        const base =
            draftPermissions?.roleId === selectedRoleId
                ? draftPermissions.permissions
                : structuredClone(selectedRole?.permissions ?? {});
        setDraftPermissions({
            roleId: selectedRoleId,
            permissions: toggleAllPermissions(
                base,
                code,
                checked,
                allSidebarCodes
            ),
        });
    };

    const handleSave = () => {
        if (selectedRoleId === null) return;

        updatePermissions.mutate(
            {
                id: selectedRoleId,
                permissions,
            },
            {
                onSuccess: () => {
                    setDraftPermissions(null);
                    toast.success("Lưu phân quyền thành công");
                },
                onError: (err) => {
                    toast.error(
                        err instanceof Error
                            ? err.message
                            : "Không thể lưu phân quyền."
                    );
                },
            }
        );
    };

    const renderSidebarItem = (
        item: SidebarItem,
        depth = 0
    ): React.ReactNode => {
        const isParent = (item.children?.length ?? 0) > 0;

        return (
            <React.Fragment
                key={`${item.code}-${item.path ?? depth}`}
            >
                <tr
                    className={
                        isParent
                            ? "border-t bg-muted/40"
                            : "border-t hover:bg-muted/30"
                    }
                >
                    {/* Sidebar name */}
                    <td
                        className={`sticky left-0 z-10 border-b p-4 ${isParent
                            ? "bg-muted"
                            : "bg-background"
                            }`}
                    >
                        <div
                            className="flex items-center gap-2"
                            style={{
                                paddingLeft: `${depth * 24}px`,
                            }}
                        >
                            <span className={isParent ? "font-semibold" : "font-medium"}>
                                {item.name}
                            </span>

                            <span className="text-xs text-muted-foreground">
                                {item.code}
                            </span>
                        </div>
                    </td>

                    {/* Action permissions */}
                    {ACTIONS.map((action) => (
                        <td
                            key={action}
                            className="p-4 text-center align-middle"
                        >
                            {!isParent && (
                                <div className="flex items-center justify-center">
                                    <Checkbox
                                        checked={hasPermission(
                                            permissions,
                                            item.code,
                                            action
                                        )}
                                        onCheckedChange={(checked) =>
                                            handlePermissionChange(
                                                item.code,
                                                action,
                                                checked === true
                                            )
                                        }
                                        aria-label={`${item.name} - ${ACTION_LABELS[action]}`}
                                    />
                                </div>
                            )}
                        </td>
                    ))}

                    {/* All permissions */}
                    <td className="p-4 text-center align-middle">
                        {!isParent && (
                            <div className="flex items-center justify-center">
                                <Checkbox
                                    checked={hasAllPermissions(
                                        permissions,
                                        item.code
                                    )}
                                    onCheckedChange={(checked) =>
                                        handleAllChange(
                                            item.code,
                                            checked === true
                                        )
                                    }
                                    aria-label={`${item.name} - Tất cả`}
                                />
                            </div>
                        )}
                    </td>
                </tr>

                {/* Render children */}
                {item.children?.map((child) =>
                    renderSidebarItem(child, depth + 1)
                )}
            </React.Fragment>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold">
                        Phân quyền Sidebar
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Cấp quyền truy cập menu và thao tác
                        cho từng vai trò.
                    </p>
                </div>

                <Button
                    onClick={handleSave}
                    disabled={
                        selectedRoleId === null ||
                        updatePermissions.isPending
                    }
                >
                    <Save className="mr-2 h-4 w-4" />

                    {updatePermissions.isPending
                        ? "Đang lưu..."
                        : "Lưu thay đổi"}
                </Button>
            </div>

            <div className="max-w-sm space-y-2">
                <label className="text-sm font-medium">
                    Chọn vai trò
                </label>

                <Select
                    value={selectedRoleId?.toString() ?? ""}
                    onValueChange={(value) =>
                        setSelectedRoleId(value ? Number(value) : null)
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Chọn vai trò">
                            {selectedRole?.name}
                        </SelectValue>
                    </SelectTrigger>

                    <SelectContent>
                        {roles.map((role) => (
                            <SelectItem
                                key={role.id}
                                value={role?.id?.toString()}
                            >
                                {role.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {selectedRoleId !== null && (
                <div className="rounded-lg border">
                    <div className="flex items-center gap-2 border-b p-4">
                        <ShieldCheck className="h-5 w-5" />

                        <h3 className="font-semibold">
                            Danh sách quyền
                        </h3>
                    </div>

                    <div className="max-h-[560px] overflow-auto rounded-b-lg">
                        <table className="w-full min-w-[700px] table-fixed border-separate border-spacing-0 text-sm">
                            <colgroup>
                                <col />
                                {ACTIONS.map((action) => (
                                    <col key={action} className="w-24" />
                                ))}
                                <col className="w-24" />
                            </colgroup>

                            <thead>
                                <tr>
                                    <th className="sticky top-0 left-0 z-30 border-b bg-muted p-4 text-left">
                                        Sidebar
                                    </th>

                                    {ACTIONS.map((action) => (
                                        <th
                                            key={action}
                                            className="sticky top-0 z-20 border-b bg-muted p-4 text-center align-middle"
                                        >
                                            {ACTION_LABELS[action]}
                                        </th>
                                    ))}

                                    <th className="sticky top-0 z-20 border-b bg-muted p-4 text-center align-middle">
                                        Tất cả
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {sidebarItems.map((item) =>
                                    renderSidebarItem(item)
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}