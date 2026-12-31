import { useMemo, useState } from "react";
import {
    Search,
    FilterX,
    CheckCheck,
    X,
    ChevronDown,
    ChevronUp,
    Layers3,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    type PermissionAction,
    ACTION_LABELS,
} from "../types";
import type { SysFunction } from "@/features/sys-function";
import SearchableSelect from "./searchable-select";

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;

    sidebarCode: string;
    sidebarName: string;
    action: PermissionAction;

    functions: SysFunction[];
    selectedIds: number[];

    isSaving?: boolean;
    onSave: (ids: number[]) => void;
}

type SelectionFilter = "ALL" | "SELECTED" | "UNSELECTED";

const ALL = "ALL";

const METHODS = [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
] as const;

const ACTION_METHODS: Record<PermissionAction, string> = {
    view: "GET",
    create: "POST",
    update: "PUT",
    delete: "DELETE",
};

function getModule(func: SysFunction): string {
    return func.module?.toUpperCase() || "OTHER";
}

function getAction(func: SysFunction): string {
    return func.methodName || "OTHER";
}

export default function FunctionSelectorDialog({
    open,
    onOpenChange,
    sidebarCode,
    sidebarName,
    action,
    functions,
    selectedIds,
    isSaving = false,
    onSave,
}: Props) {
    const [expandedModules, setExpandedModules] = useState<string[]>([]);

    const toggleExpand = (moduleName: string) => {
        setExpandedModules((prev) =>
            prev.includes(moduleName)
                ? prev.filter((name) => name !== moduleName)
                : [...prev, moduleName]
        );
    };

    const [search, setSearch] = useState("");
    const [module, setModule] = useState(ALL);
    const [apiAction, setApiAction] = useState(ALL);
    const [method, setMethod] = useState(ACTION_METHODS[action] ?? ALL);
    const [selectionFilter, setSelectionFilter] =
        useState<SelectionFilter>("ALL");

    const [checkedIds, setCheckedIds] = useState<number[]>(
        () => [...selectedIds]
    );

    const checkedSet = useMemo(
        () => new Set(checkedIds),
        [checkedIds]
    );

    // Danh sách module
    const modules = useMemo(() => {
        return [...new Set(functions.map(getModule))].sort();
    }, [functions]);

    // Danh sách action phụ thuộc module
    const apiActions = useMemo(() => {
        const moduleFunctions =
            module === ALL
                ? functions
                : functions.filter(
                    (func) => getModule(func) === module
                );

        return [...new Set(moduleFunctions.map(getAction))].sort();
    }, [functions, module]);

    const moduleOptions = useMemo(
        () => [
            { label: "Tất cả Module", value: ALL },
            ...modules.map((item) => ({
                label: item,
                value: item,
            })),
        ],
        [modules]
    );

    const actionOptions = useMemo(
        () => [
            { label: "Tất cả Action", value: ALL },
            ...apiActions.map((item) => ({
                label: item,
                value: item,
            })),
        ],
        [apiActions]
    );

    const methodOptions = [
        { label: "Tất cả Method", value: ALL },
        ...METHODS.map((item) => ({
            label: item,
            value: item,
        })),
    ];

    const selectionOptions = [
        { label: "Tất cả trạng thái", value: "ALL" },
        { label: "Đã chọn", value: "SELECTED" },
        { label: "Chưa chọn", value: "UNSELECTED" },
    ];

    // Danh sách API sau khi lọc
    const filteredFunctions = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        return functions.filter((func) => {
            const funcModule = getModule(func);
            const funcAction = getAction(func);

            const matchesSearch =
                !keyword ||
                [
                    func.name,
                    func.code,
                    func.apiPath,
                    func.controllerName,
                    func.methodName,
                    func.module,
                ].some((value) =>
                    value?.toLowerCase().includes(keyword)
                );

            const matchesModule =
                module === ALL || funcModule === module;

            const matchesAction =
                apiAction === ALL || funcAction === apiAction;

            const matchesMethod =
                method === ALL ||
                func.httpMethod?.toUpperCase() === method;

            const isChecked = checkedSet.has(func.id);

            const matchesSelection =
                selectionFilter === "ALL" ||
                (selectionFilter === "SELECTED" && isChecked) ||
                (selectionFilter === "UNSELECTED" && !isChecked);

            return (
                matchesSearch &&
                matchesModule &&
                matchesAction &&
                matchesMethod &&
                matchesSelection
            );
        });
    }, [
        functions,
        search,
        module,
        apiAction,
        method,
        selectionFilter,
        checkedSet,
    ]);

    const groupedFunctions = useMemo(() => {
        const groups = new Map<string, SysFunction[]>();

        filteredFunctions.forEach((func) => {
            const moduleName = func.module || "OTHER";

            if (!groups.has(moduleName)) {
                groups.set(moduleName, []);
            }

            groups.get(moduleName)!.push(func);
        });

        return [...groups.entries()]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([moduleName, items]) => ({
                moduleName,
                items,
            }));
    }, [filteredFunctions]);

    const toggleFunction = (id: number, checked: boolean) => {
        setCheckedIds((prev) =>
            checked
                ? [...new Set([...prev, id])]
                : prev.filter((item) => item !== id)
        );
    };

    const selectFiltered = () => {
        setCheckedIds((prev) => [
            ...new Set([
                ...prev,
                ...filteredFunctions.map((func) => func.id),
            ]),
        ]);
    };

    const clearFiltered = () => {
        const ids = new Set(
            filteredFunctions.map((func) => func.id)
        );

        setCheckedIds((prev) =>
            prev.filter((id) => !ids.has(id))
        );
    };

    const resetFilters = () => {
        setSearch("");
        setModule(ALL);
        setApiAction(ALL);
        setMethod(ALL);
        setSelectionFilter("ALL");
    };

    const selectedVisibleCount = filteredFunctions.filter(
        (func) => checkedSet.has(func.id)
    ).length;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="
                    flex h-[92dvh] w-[96vw] max-w-[1600px]
                    flex-col gap-0 overflow-hidden p-0
                    sm:max-w-[1600px]
                "
            >
                {/* HEADER */}
                <DialogHeader className="shrink-0 border-b px-6 py-4">
                    <DialogTitle className="text-xl">
                        Cấu hình API - {sidebarName}
                    </DialogTitle>

                    <DialogDescription>
                        {sidebarCode} / {ACTION_LABELS[action]}
                    </DialogDescription>
                </DialogHeader>

                {/* BODY: 2 COLUMNS */}
                <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
                    {/* LEFT COLUMN: FILTERS (approx 20-25% width) */}
                    <aside className="flex shrink-0 flex-col gap-4 border-b bg-muted/20 p-5 lg:w-[280px] xl:w-[320px] lg:border-b-0 lg:border-r lg:overflow-y-auto">
                        <div className="text-sm font-semibold text-foreground">
                            Bộ lọc tìm kiếm
                        </div>

                        {/* SEARCH */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">
                                Từ khóa
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    className="bg-background pl-9"
                                    placeholder="Tên API, code, endpoint..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        {/* MODULE */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">
                                Module
                            </label>
                            <SearchableSelect
                                value={module}
                                onChange={(value) => {
                                    setModule(value);
                                    setApiAction(ALL);
                                }}
                                options={moduleOptions}
                                placeholder="Chọn Module"
                                searchPlaceholder="Tìm Module..."
                                className="w-full bg-background"
                            />
                        </div>

                        {/* ACTION */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">
                                Action
                            </label>
                            <SearchableSelect
                                value={apiAction}
                                onChange={setApiAction}
                                options={actionOptions}
                                placeholder="Chọn Action"
                                searchPlaceholder="Tìm Action..."
                                className="w-full bg-background"
                            />
                        </div>

                        {/* METHOD */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">
                                HTTP Method
                            </label>
                            <SearchableSelect
                                value={method}
                                onChange={setMethod}
                                options={methodOptions}
                                placeholder="Chọn Method"
                                searchPlaceholder="Tìm Method..."
                                className="w-full bg-background"
                            />
                        </div>

                        {/* SELECTION STATUS */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">
                                Trạng thái chọn
                            </label>
                            <SearchableSelect
                                value={selectionFilter}
                                onChange={(value) =>
                                    setSelectionFilter(value as SelectionFilter)
                                }
                                options={selectionOptions}
                                placeholder="Trạng thái"
                                searchPlaceholder="Tìm trạng thái..."
                                className="w-full bg-background"
                            />
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={resetFilters}
                            className="mt-2 w-full gap-2 bg-background"
                        >
                            <FilterX className="h-4 w-4" />
                            Xóa bộ lọc
                        </Button>
                    </aside>

                    {/* RIGHT COLUMN: TOOLBAR + MODULE GRID */}
                    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-5">
                        {/* TOOLBAR */}
                        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b pb-3">
                            <div className="text-sm text-muted-foreground">
                                Hiển thị{" "}
                                <strong className="text-foreground">
                                    {filteredFunctions.length}
                                </strong>{" "}
                                API
                                <span className="mx-2">•</span>
                                Đã chọn{" "}
                                <strong className="text-foreground">
                                    {checkedIds.length}
                                </strong>{" "}
                                API
                                <span className="mx-2">•</span>
                                Trong kết quả: {selectedVisibleCount} đã chọn
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={selectFiltered}
                                    disabled={filteredFunctions.length === 0}
                                >
                                    <CheckCheck className="mr-2 h-4 w-4" />
                                    Chọn kết quả lọc
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={clearFiltered}
                                    disabled={selectedVisibleCount === 0}
                                >
                                    <X className="mr-2 h-4 w-4" />
                                    Bỏ chọn kết quả lọc
                                </Button>
                            </div>
                        </div>

                        {/* API GRID LIST */}
                        <div className="min-h-0 flex-1 overflow-y-auto pr-2">
                            {groupedFunctions.length === 0 ? (
                                <div className="flex h-full items-center justify-center rounded-lg border p-6 text-sm text-muted-foreground">
                                    Không tìm thấy API phù hợp
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
                                    {groupedFunctions.map((group) => {
                                        const expanded = expandedModules.includes(
                                            group.moduleName
                                        );

                                        const selectedCount = group.items.filter(
                                            (func) => checkedSet.has(func.id)
                                        ).length;

                                        const allSelected =
                                            group.items.length > 0 &&
                                            selectedCount === group.items.length;

                                        const toggleModule = (checked: boolean) => {
                                            const ids = new Set(
                                                group.items.map((func) => func.id)
                                            );

                                            setCheckedIds((prev) =>
                                                checked
                                                    ? [...new Set([...prev, ...ids])]
                                                    : prev.filter((id) => !ids.has(id))
                                            );
                                        };

                                        return (
                                            <div
                                                key={group.moduleName}
                                                className={`
                                                    overflow-hidden rounded-xl border
                                                    bg-card shadow-sm transition-all
                                                    ${expanded
                                                        ? "border-primary/40 shadow-md"
                                                        : "hover:shadow-md"
                                                    }
                                                `}
                                            >
                                                {/* MODULE HEADER - CLICKABLE TO EXPAND */}
                                                <div
                                                    onClick={() =>
                                                        toggleExpand(group.moduleName)
                                                    }
                                                    className={`
                                                        flex cursor-pointer select-none items-center gap-3 px-4 py-3.5
                                                        transition-colors
                                                        ${expanded
                                                            ? "bg-primary/10 border-b border-primary/20"
                                                            : "bg-card hover:bg-muted/50"
                                                        }
                                                    `}
                                                >
                                                    {/* Ngăn sự kiện click lan lên header */}
                                                    <div
                                                        onClick={(e) =>
                                                            e.stopPropagation()
                                                        }
                                                        className="flex items-center"
                                                    >
                                                        <Checkbox
                                                            checked={allSelected}
                                                            onCheckedChange={(checked) =>
                                                                toggleModule(
                                                                    checked === true
                                                                )
                                                            }
                                                            aria-label={`Chọn tất cả ${group.moduleName}`}
                                                        />
                                                    </div>

                                                    <div className="flex min-w-0 flex-1 items-center gap-3">
                                                        <div
                                                            className={`
                                                                flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors
                                                                ${expanded
                                                                    ? "bg-primary text-primary-foreground"
                                                                    : "bg-primary/10 text-primary"
                                                                }
                                                            `}
                                                        >
                                                            <Layers3 className="h-4 w-4" />
                                                        </div>

                                                        <div className="min-w-0">
                                                            <div
                                                                className={`truncate font-semibold transition-colors ${expanded
                                                                    ? "text-primary"
                                                                    : "text-foreground"
                                                                    }`}
                                                            >
                                                                {group.moduleName}
                                                            </div>

                                                            <div className="text-xs text-muted-foreground">
                                                                {group.items.length} API
                                                                {" • "}
                                                                Đã chọn {selectedCount}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* EXPAND ICON */}
                                                    <div
                                                        className={`
                                                            ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-md
                                                            ${expanded
                                                                ? "text-primary"
                                                                : "text-muted-foreground"
                                                            }
                                                        `}
                                                    >
                                                        {expanded ? (
                                                            <ChevronUp className="h-4 w-4" />
                                                        ) : (
                                                            <ChevronDown className="h-4 w-4" />
                                                        )}
                                                    </div>
                                                </div>

                                                {/* MODULE CONTENT */}
                                                {expanded && (
                                                    <div className="bg-muted/10">
                                                        <div className="max-h-[380px] space-y-2 overflow-y-auto p-3">
                                                            {group.items.map((func) => {
                                                                const checked =
                                                                    checkedSet.has(func.id);

                                                                return (
                                                                    <div
                                                                        key={func.id}
                                                                        className={`
                                                                            flex items-start gap-3
                                                                            rounded-lg border
                                                                            bg-background p-3
                                                                            transition-colors
                                                                            hover:bg-muted/40
                                                                            ${checked
                                                                                ? "border-primary/40 bg-primary/5"
                                                                                : ""
                                                                            }
                                                                        `}
                                                                    >
                                                                        <Checkbox
                                                                            className="mt-1"
                                                                            checked={checked}
                                                                            onCheckedChange={(value) =>
                                                                                toggleFunction(
                                                                                    func.id,
                                                                                    value === true
                                                                                )
                                                                            }
                                                                            aria-label={`Chọn ${func.code}`}
                                                                        />

                                                                        <div className="min-w-0 flex-1 space-y-1.5">
                                                                            {/* NAME + METHOD */}
                                                                            <div className="flex flex-wrap items-center gap-2">
                                                                                <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-semibold">
                                                                                    {func.httpMethod}
                                                                                </span>

                                                                                <span className="break-words text-sm font-medium">
                                                                                    {func.name}
                                                                                </span>
                                                                            </div>

                                                                            {/* ENDPOINT */}
                                                                            <div className="break-all font-mono text-xs text-muted-foreground">
                                                                                {func.apiPath}
                                                                            </div>

                                                                            {/* CONTROLLER + CODE */}
                                                                            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                                                                                <span>
                                                                                    {func.controllerName}
                                                                                </span>
                                                                                <span>•</span>
                                                                                <span>
                                                                                    {func.code}
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* FOOTER */}
                <DialogFooter className="mx-0 shrink-0 border-t bg-background px-6 mb-0 py-4">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <span className="text-sm text-muted-foreground">
                            Tổng cộng{" "}
                            <strong className="text-foreground">
                                {checkedIds.length}
                            </strong>{" "}
                            API được chọn
                        </span>

                        <div className="flex gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                disabled={isSaving}
                                onClick={() => onOpenChange(false)}
                            >
                                Hủy
                            </Button>

                            <Button
                                type="button"
                                disabled={isSaving}
                                onClick={() => onSave(checkedIds)}
                            >
                                {isSaving
                                    ? "Đang lưu..."
                                    : "Lưu cấu hình"}
                            </Button>
                        </div>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}