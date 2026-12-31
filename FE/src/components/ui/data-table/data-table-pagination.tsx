import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    MoreHorizontal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { PaginationMeta } from "@/types/api.types";
import { cn } from "@/lib/utils";

interface DataTablePaginationProps {
    pagination: PaginationMeta;
    pageSizeOptions?: number[];
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    disabled?: boolean;
}

type PageItem = number | "ellipsis-left" | "ellipsis-right";

function getPageItems(currentPage: number, totalPages: number): PageItem[] {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const items: PageItem[] = [1];
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    if (start > 2) items.push("ellipsis-left");
    for (let i = start; i <= end; i++) items.push(i);
    if (end < totalPages - 1) items.push("ellipsis-right");
    items.push(totalPages);

    return items;
}

export function DataTablePagination({
    pagination,
    pageSizeOptions = [10, 20, 50, 100],
    onPageChange,
    onPageSizeChange,
    disabled = false,
}: DataTablePaginationProps) {
    const safeTotalPages = Math.max(pagination.totalPages, 1);
    const currentPage = Math.min(Math.max(pagination.page, 1), safeTotalPages);
    const { pageSize, totalElements } = pagination;

    const startItem =
        totalElements === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const endItem =
        totalElements === 0
            ? 0
            : Math.min(currentPage * pageSize, totalElements);

    const canPrevious = pagination.hasPrevious && currentPage > 1;
    const canNext = pagination.hasNext && currentPage < safeTotalPages;
    const pageItems = getPageItems(currentPage, safeTotalPages);

    const goToPage = (nextPage: number) => {
        const clamped = Math.min(Math.max(nextPage, 1), safeTotalPages);
        if (clamped !== currentPage) {
            onPageChange(clamped);
        }
    };

    const handlePageSizeChange = (value: string | null) => {
        if (!value) return;
        const nextSize = Number(value);
        if (Number.isFinite(nextSize) && nextSize > 0 && nextSize !== pageSize) {
            onPageSizeChange(nextSize);
        }
    };

    return (
        <div className="flex items-center justify-between gap-2 px-1 text-sm text-muted-foreground">
            {/* Desktop: thông tin bản ghi */}
            <div className="hidden md:block">
                Hiển thị{" "}
                <span className="font-medium text-foreground">
                    {startItem}–{endItem}
                </span>{" "}
                /{" "}
                <span className="font-medium text-foreground">
                    {totalElements}
                </span>{" "}
                bản ghi
            </div>

            {/* Gom hết sang 1 cụm bên phải */}
            <div className="ml-auto flex w-full items-center justify-end gap-2 sm:w-auto sm:gap-5">
                {/* PageSize */}
                <div className="flex items-center gap-2">
                    <span className="hidden whitespace-nowrap sm:inline">
                        Số dòng / trang
                    </span>
                    <Select
                        value={String(pageSize)}
                        onValueChange={handlePageSizeChange}
                        disabled={disabled}
                    >
                        <SelectTrigger className="h-8 w-[72px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent side="top">
                            {pageSizeOptions.map((size) => (
                                <SelectItem key={size} value={String(size)}>
                                    {size}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Mobile: chỉ nút tiến / lùi */}
                <div className="flex items-center gap-1.5 sm:hidden">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1 px-2.5"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={disabled || !canPrevious}
                    >
                        <ChevronLeft className="h-4 w-4" />
                        Trước
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1 px-2.5"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={disabled || !canNext}
                    >
                        Sau
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>

                {/* Tablet / Desktop: đầy đủ số trang */}
                <div className="hidden items-center gap-1 sm:flex">
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => goToPage(1)}
                        disabled={disabled || !canPrevious}
                        aria-label="Trang đầu"
                    >
                        <ChevronsLeft className="h-4 w-4" />
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={disabled || !canPrevious}
                        aria-label="Trang trước"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="flex items-center gap-1 px-0.5">
                        {pageItems.map((item) => {
                            if (
                                item === "ellipsis-left" ||
                                item === "ellipsis-right"
                            ) {
                                return (
                                    <span
                                        key={item}
                                        className="flex h-8 w-7 items-center justify-center text-muted-foreground"
                                        aria-hidden="true"
                                    >
                                        <MoreHorizontal className="h-4 w-4" />
                                    </span>
                                );
                            }

                            const isActive = item === currentPage;

                            return (
                                <Button
                                    key={item}
                                    type="button"
                                    variant={isActive ? "default" : "outline"}
                                    size="icon"
                                    disabled={disabled}
                                    onClick={() => goToPage(item)}
                                    aria-label={`Trang ${item}`}
                                    aria-current={isActive ? "page" : undefined}
                                    className={cn(
                                        "h-8 min-w-8 px-2 text-xs tabular-nums",
                                        isActive && "font-semibold"
                                    )}
                                >
                                    {item}
                                </Button>
                            );
                        })}
                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={disabled || !canNext}
                        aria-label="Trang sau"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => goToPage(safeTotalPages)}
                        disabled={disabled || !canNext}
                        aria-label="Trang cuối"
                    >
                        <ChevronsRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}