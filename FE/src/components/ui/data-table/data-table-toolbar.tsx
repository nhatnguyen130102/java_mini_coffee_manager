import { useMemo, type ReactNode } from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface ToolbarOption {
    value: string;
    label: string;
}

export interface ToolbarFilterConfig {
    key: string;
    /** Giá trị đại diện cho "tất cả" (mặc định "all") */
    allValue?: string;
    /** Nhãn cho lựa chọn "tất cả" (ví dụ "Tất cả vai trò") */
    allLabel?: string;
    /** Có tự động thêm option "tất cả" vào đầu danh sách hay không (mặc định true) */
    includeAllOption?: boolean;
    value: string;
    options: ToolbarOption[];
    onChange: (value: string) => void;
    widthClassName?: string;
    disabled?: boolean;
}

export interface DataTableToolbarProps {
    /** Từ khóa tìm kiếm */
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    /** Nếu truyền danh sách searchFields sẽ hiện dropdown chọn trường tìm kiếm */
    searchFields?: ToolbarOption[];
    searchField?: string;
    onSearchFieldChange?: (field: string) => void;
    searchFieldWidthClassName?: string;
    /** Danh sách dropdown filter động theo từng entity */
    filters?: ToolbarFilterConfig[];
    /** Mặc định tự tính từ searchValue và filters */
    hasActiveFilters?: boolean;
    onResetFilters?: () => void;
    resetLabel?: string;
    /** Slot tùy chọn bên phải toolbar (nút export, làm mới, ...) */
    actions?: ReactNode;
    className?: string;
}

function ToolbarFilterSelect({ config }: { config: ToolbarFilterConfig }) {
    const {
        allValue = "all",
        allLabel = "Tất cả",
        includeAllOption = true,
        value,
        options,
        onChange,
        widthClassName = "w-[170px]",
        disabled = false,
    } = config;

    const mergedOptions = useMemo<ToolbarOption[]>(() => {
        if (!includeAllOption) return options;
        if (options.some((opt) => opt.value === allValue)) return options;
        return [{ value: allValue, label: allLabel }, ...options];
    }, [includeAllOption, options, allValue, allLabel]);

    const itemsMap = useMemo(() => {
        const map: Record<string, string> = {};
        for (const opt of mergedOptions) {
            map[opt.value] = opt.label;
        }
        return map;
    }, [mergedOptions]);

    return (
        <Select
            items={itemsMap}
            value={value}
            onValueChange={(nextValue) => {
                if (nextValue !== null) onChange(nextValue);
            }}
            disabled={disabled}
        >
            <SelectTrigger className={widthClassName}>
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                {mergedOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export function DataTableToolbar({
    searchValue,
    onSearchChange,
    searchPlaceholder,
    searchFields,
    searchField,
    onSearchFieldChange,
    searchFieldWidthClassName = "w-[140px]",
    filters = [],
    hasActiveFilters,
    onResetFilters,
    resetLabel = "Đặt lại",
    actions,
    className,
}: DataTableToolbarProps) {
    const showSearch = onSearchChange !== undefined;
    const showSearchFieldSelect =
        Boolean(searchFields && searchFields.length > 0 && onSearchFieldChange);

    const searchFieldItems = useMemo(() => {
        const map: Record<string, string> = {};
        for (const field of searchFields ?? []) {
            map[field.value] = field.label;
        }
        return map;
    }, [searchFields]);

    const selectedFieldLabel = searchField ? searchFieldItems[searchField] : undefined;
    const computedPlaceholder =
        searchPlaceholder ??
        (selectedFieldLabel
            ? `Tìm theo ${selectedFieldLabel.toLowerCase()}...`
            : "Tìm kiếm...");

    const computedHasActiveFilters =
        hasActiveFilters ??
        ((searchValue?.trim() ?? "") !== "" ||
            filters.some((f) => f.value !== (f.allValue ?? "all")));

    return (
        <div
            className={cn(
                "flex flex-wrap items-center justify-between gap-3",
                className
            )}
        >
            <div className="flex flex-1 flex-wrap items-center gap-3">
                {showSearch && (
                    <div className="flex w-full min-w-[240px] max-w-md flex-1 items-center gap-2">
                        {showSearchFieldSelect && (
                            <Select
                                items={searchFieldItems}
                                value={searchField ?? searchFields![0].value}
                                onValueChange={(nextValue) => {
                                    if (nextValue !== null) {
                                        onSearchFieldChange?.(nextValue);
                                    }
                                }}
                            >
                                <SelectTrigger
                                    className={cn(
                                        "shrink-0",
                                        searchFieldWidthClassName
                                    )}
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {searchFields!.map((field) => (
                                        <SelectItem
                                            key={field.value}
                                            value={field.value}
                                        >
                                            {field.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}

                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder={computedPlaceholder}
                                value={searchValue ?? ""}
                                onChange={(e) => onSearchChange(e.target.value)}
                                className={cn(
                                    "pl-8",
                                    searchValue ? "pr-8" : undefined
                                )}
                            />
                            {searchValue && (
                                <button
                                    type="button"
                                    onClick={() => onSearchChange("")}
                                    aria-label="Xóa tìm kiếm"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {filters.map((filter) => (
                    <ToolbarFilterSelect key={filter.key} config={filter} />
                ))}

                {onResetFilters && computedHasActiveFilters && (
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={onResetFilters}
                        className="px-2.5"
                    >
                        {resetLabel}
                        <X className="ml-1.5 h-4 w-4" />
                    </Button>
                )}
            </div>

            {actions && (
                <div className="flex items-center gap-2">{actions}</div>
            )}
        </div>
    );
}
