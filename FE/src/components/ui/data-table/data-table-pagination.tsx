import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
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

interface DataTablePaginationProps {
    pagination: PaginationMeta;
    pageSizeOptions?: number[];
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    disabled?: boolean;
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
        totalElements === 0 ? 0 : Math.min(currentPage * pageSize, totalElements);

    const canPrevious = pagination.hasPrevious && currentPage > 1;
    const canNext = pagination.hasNext && currentPage < safeTotalPages;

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
        <div className="flex flex-col gap-3 px-1 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <div>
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

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-2">
                    <span className="whitespace-nowrap">Số dòng / trang</span>
                    <Select
                        value={String(pageSize)}
                        onValueChange={handlePageSizeChange}
                        disabled={disabled}
                    >
                        <SelectTrigger className="h-8 w-[76px]">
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

                <div className="whitespace-nowrap font-medium text-foreground">
                    Trang {currentPage} / {safeTotalPages}
                </div>

                <div className="flex items-center gap-1">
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
