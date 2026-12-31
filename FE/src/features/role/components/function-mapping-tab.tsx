import React, { useMemo, useState } from "react";
import {
    Settings2,
    Link2,
} from "lucide-react";

import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import { toast } from "@/lib/toast";

import { Button } from "@/components/ui/button";
import {
    functionMappingApi,
} from "../services/function-mapping.api";
import { type FunctionMapping, type PermissionAction, type SidebarItem, ACTIONS, ACTION_LABELS } from "../types";
import FunctionSelectorDialog from "./function-selector-dialog";
import type { SysFunction } from "@/features/sys-function";


interface Props {
    sidebarItems: SidebarItem[];
    functions: SysFunction[];
}

interface ActiveMapping {
    sidebarCode: string;
    sidebarName: string;
    action: PermissionAction;
}

export default function FunctionMappingTab({
    sidebarItems,
    functions,
}: Props) {
    const queryClient = useQueryClient();

    const [activeMapping, setActiveMapping] =
        useState<ActiveMapping | null>(null);

    const {
        data: mappings = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ["sidebar-function-mappings"],
        queryFn: functionMappingApi.getAll,
    });

    const saveMutation = useMutation({
        mutationFn: functionMappingApi.save,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["sidebar-function-mappings"],
            });

            toast.success("Lưu cấu hình API thành công");
            setActiveMapping(null);
        },

        onError: (err) => {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Không thể lưu cấu hình API."
            );
        },
    });

    const mappingLookup = useMemo(() => {
        const map = new Map<string, FunctionMapping>();

        mappings.forEach((mapping) => {
            map.set(
                `${mapping.sidebarCode}:${mapping.action.toLowerCase()}`,
                mapping
            );
        });

        return map;
    }, [mappings]);

    const getMapping = (
        code: string,
        action: PermissionAction
    ): FunctionMapping | undefined => {
        return mappingLookup.get(`${code}:${action}`);
    };

    const openMapping = (
        item: SidebarItem,
        action: PermissionAction
    ) => {
        setActiveMapping({
            sidebarCode: item.code,
            sidebarName: item.name,
            action,
        });
    };

    const handleSave = (functionIds: number[]) => {
        if (!activeMapping) return;

        saveMutation.mutate({
            sidebarCode: activeMapping.sidebarCode,
            action: activeMapping.action,
            functionIds,
        });
    };

    const renderItem = (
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
                    {/* Sidebar */}
                    <td
                        className={`sticky left-0 z-10 border-b p-4 ${isParent
                            ? "bg-muted"
                            : "bg-background"
                            }`}
                    >
                        <div
                            style={{
                                paddingLeft: `${depth * 24}px`,
                            }}
                        >
                            <div
                                className={
                                    isParent
                                        ? "font-semibold"
                                        : "font-medium"
                                }
                            >
                                {item.name}
                            </div>

                            <div className="text-xs text-muted-foreground">
                                {item.code}
                            </div>
                        </div>
                    </td>

                    {/* Action API mapping */}
                    {ACTIONS.map((action) => {
                        const mapping = getMapping(
                            item.code,
                            action
                        );

                        const count =
                            mapping?.functionIds.length ?? 0;

                        return (
                            <td
                                key={action}
                                className="p-3 text-center align-middle"
                            >
                                {!isParent && (
                                    <div className="flex items-center justify-center">
                                        <Button
                                            type="button"
                                            variant={
                                                count > 0
                                                    ? "secondary"
                                                    : "outline"
                                            }
                                            size="sm"
                                            className="gap-2"
                                            onClick={() =>
                                                openMapping(item, action)
                                            }
                                        >
                                            <Link2 className="h-3.5 w-3.5" />

                                            {count} API
                                        </Button>
                                    </div>
                                )}
                            </td>
                        );
                    })}
                </tr>

                {/* Menu con */}
                {item.children?.map((child) =>
                    renderItem(child, depth + 1)
                )}
            </React.Fragment>
        );
    };

    if (isLoading) {
        return (
            <div className="p-6 text-sm text-muted-foreground">
                Đang tải cấu hình API...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="space-y-3 p-6">
                <p className="text-sm text-destructive">
                    {error instanceof Error
                        ? error.message
                        : "Không thể tải cấu hình API."}
                </p>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void refetch()}
                >
                    Thử lại
                </Button>
            </div>
        );
    }

    const selectedMapping = activeMapping
        ? getMapping(
            activeMapping.sidebarCode,
            activeMapping.action
        )
        : undefined;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-semibold">
                    Cấu hình chức năng
                </h2>

                <p className="text-sm text-muted-foreground">
                    Liên kết các API với từng thao tác
                    của Sidebar.
                </p>
            </div>

            <div className="rounded-lg border">
                <div className="flex items-center gap-2 border-b p-4">
                    <Settings2 className="h-5 w-5" />

                    <h3 className="font-semibold">
                        Sidebar Function Mapping
                    </h3>
                </div>

                <div className="max-h-[calc(100vh-340px)] min-h-[300px] overflow-auto rounded-b-lg">
                    <table className="w-full min-w-[700px] table-fixed border-separate border-spacing-0 text-sm">

                        {/* Column width */}
                        <colgroup>
                            <col />

                            {ACTIONS.map((action) => (
                                <col
                                    key={action}
                                    className="w-28"
                                />
                            ))}
                        </colgroup>

                        {/* Sticky Header */}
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
                            </tr>
                        </thead>

                        <tbody>
                            {sidebarItems.map((item) =>
                                renderItem(item)
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {activeMapping && (
                <FunctionSelectorDialog
                    key={`${activeMapping.sidebarCode}:${activeMapping.action}`}
                    open={true}
                    onOpenChange={(open) => {
                        if (!open && !saveMutation.isPending) {
                            setActiveMapping(null);
                        }
                    }}
                    sidebarCode={activeMapping.sidebarCode}
                    sidebarName={activeMapping.sidebarName}
                    action={activeMapping.action}
                    functions={functions}
                    selectedIds={
                        selectedMapping?.functionIds ?? []
                    }
                    isSaving={saveMutation.isPending}
                    onSave={handleSave}
                />
            )}
        </div>
    );
}