import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
    useTable,
    type ColumnDef,
    type ColumnFiltersState,
    type PaginationState,
    type RowData,
    type RowSelectionState,
    type SortingState,
    type Updater,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, X } from "lucide-react";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { PaginationMeta } from "@/types/api.types";
import { features, type DataTableFeatures } from "./data-table-features";
import { DataTablePagination } from "./data-table-pagination";
import { Button } from "../button";

export interface SortParam {
    sortBy: string;
    sortDir: "asc" | "desc";
}

export interface DataTableProps<TData extends RowData> {
    columns: ColumnDef<DataTableFeatures, TData>[];
    data: TData[];
    pagination?: PaginationMeta;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    pageSizeOptions?: number[];

    sorting?: SortingState;
    onSortingChange?: (sorting: SortingState) => void;
    onSortChange?: (sort: SortParam | null) => void;

    /** Cột STT mặc định bật */
    showIndex?: boolean;
    indexHeader?: string;

    /** Bật checkbox chọn từng row */
    selectable?: boolean;
    /** Controlled danh sách item đã chọn (nếu cần đồng bộ từ ngoài) */
    selectedRows?: TData[];
    /** Trả về danh sách item đã được check */
    onSelectionChange?: (rows: TData[]) => void;

    isLoading?: boolean;
    isFetching?: boolean;
    skeletonRows?: number;
    emptyText?: string;
    getRowId?: (originalRow: TData, index: number) => string;
    className?: string;


    /** Slot thao tác hàng loạt khi có row được chọn */
    renderSelectionActions?: (selectedRows: TData[]) => ReactNode;
    /** Nút bỏ chọn nhanh */
    onClearSelection?: () => void;
}

type Align = "left" | "center" | "right";

function getAlignClass(align: Align = "left"): string {
    switch (align) {
        case "center":
            return "text-center";
        case "right":
            return "text-right";
        default:
            return "text-left";
    }
}

function resolveUpdater<T>(updater: Updater<T>, current: T): T {
    return typeof updater === "function"
        ? (updater as (old: T) => T)(current)
        : updater;
}

export function DataTable<TData extends RowData>({
    columns,
    data,
    pagination,
    onPageChange,
    onPageSizeChange,
    pageSizeOptions = [10, 20, 50, 100],
    sorting: controlledSorting,
    onSortingChange,
    onSortChange,
    showIndex = true,
    indexHeader = "#",
    selectable = false,
    selectedRows,
    onSelectionChange,
    isLoading = false,
    isFetching = false,
    skeletonRows = 5,
    emptyText = "Không có dữ liệu",
    getRowId,
    className,
    renderSelectionActions,
    onClearSelection,
}: DataTableProps<TData>) {
    const [internalSorting, setInternalSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const [internalPagination, setInternalPagination] =
        useState<PaginationState>({
            pageIndex: 0,
            pageSize: pageSizeOptions[0] ?? 10,
        });

    const sorting = controlledSorting ?? internalSorting;
    const isServerPagination = Boolean(pagination);
    const isServerSorting = Boolean(onSortingChange || onSortChange);

    const effectivePagination: PaginationState = isServerPagination
        ? {
            pageIndex: Math.max((pagination!.page ?? 1) - 1, 0),
            pageSize: pagination!.pageSize,
        }
        : internalPagination;

    const commitSorting = (updater: Updater<SortingState>) => {
        const next = resolveUpdater(updater, sorting);
        if (!controlledSorting) setInternalSorting(next);
        onSortingChange?.(next);
        if (onSortChange) {
            const first = next[0];
            onSortChange(
                first
                    ? { sortBy: first.id, sortDir: first.desc ? "desc" : "asc" }
                    : null
            );
        }
    };

    const commitPagination = (updater: Updater<PaginationState>) => {
        const next = resolveUpdater(updater, effectivePagination);
        if (isServerPagination) {
            if (next.pageSize !== effectivePagination.pageSize) {
                onPageSizeChange?.(next.pageSize);
            } else if (next.pageIndex !== effectivePagination.pageIndex) {
                onPageChange?.(next.pageIndex + 1);
            }
        } else {
            setInternalPagination(next);
        }
    };

    const tableColumns = useMemo<ColumnDef<DataTableFeatures, TData>[]>(() => {
        const prefix: ColumnDef<DataTableFeatures, TData>[] = [];

        if (selectable) {
            prefix.push({
                id: "__select",
                header: ({ table: tbl }) => {
                    const isAll = tbl.getIsAllPageRowsSelected();
                    const isSome = tbl.getIsSomePageRowsSelected();
                    return (
                        <div className="flex items-center justify-center">
                            <Checkbox
                                checked={isAll}
                                indeterminate={isSome && !isAll}
                                onCheckedChange={(checked) =>
                                    tbl.toggleAllPageRowsSelected(checked === true)
                                }
                                aria-label="Chọn tất cả trên trang"
                            />
                        </div>
                    );
                },
                cell: ({ row }) => (
                    <div className="flex items-center justify-center">
                        <Checkbox
                            checked={row.getIsSelected()}
                            disabled={!row.getCanSelect()}
                            onCheckedChange={(checked) =>
                                row.toggleSelected(checked === true)
                            }
                            aria-label={`Chọn dòng ${row.index + 1}`}
                        />
                    </div>
                ),
                enableSorting: false,
                meta: { align: "center" },
            });
        }

        if (showIndex) {
            const page = isServerPagination
                ? Math.max(pagination!.page ?? 1, 1)
                : effectivePagination.pageIndex + 1;
            const pageSize = Math.max(effectivePagination.pageSize, 1);

            prefix.push({
                id: "__index",
                header: indexHeader,
                enableSorting: false,
                meta: { align: "center" },
                cell: ({ row }) => (
                    <span className="font-medium text-muted-foreground tabular-nums">
                        {(page - 1) * pageSize + row.index + 1}
                    </span>
                ),
            });
        }

        return [...prefix, ...columns];
    }, [
        selectable,
        showIndex,
        indexHeader,
        isServerPagination,
        pagination,
        effectivePagination.pageIndex,
        effectivePagination.pageSize,
        columns,
    ]);

    const handleRowSelectionChange = (updater: Updater<RowSelectionState>) => {
        setRowSelection((prev) => {
            const next = resolveUpdater(updater, prev);
            if (onSelectionChange) {
                const selectedIds = new Set(
                    Object.keys(next).filter((key) => next[key])
                );
                const items = data.filter((row, idx) => {
                    const id = getRowId ? getRowId(row, idx) : String(idx);
                    return selectedIds.has(id);
                });
                onSelectionChange(items);
            }
            return next;
        });
    };

    // Đồng bộ nếu parent truyền controlled selectedRows
    useEffect(() => {
        if (!selectedRows) return;
        const nextState: RowSelectionState = {};
        const selectedSet = new Set(selectedRows);
        data.forEach((row, idx) => {
            if (selectedSet.has(row)) {
                const id = getRowId ? getRowId(row, idx) : String(idx);
                nextState[id] = true;
            }
        });
        setRowSelection(nextState);
    }, [selectedRows, data, getRowId]);

    const table = useTable({
        features,
        data,
        columns: tableColumns,
        getRowId,
        enableRowSelection: selectable,
        manualPagination: isServerPagination,
        manualSorting: isServerSorting,
        pageCount: isServerPagination
            ? Math.max(pagination!.totalPages, 1)
            : undefined,
        onSortingChange: commitSorting,
        onColumnFiltersChange: setColumnFilters,
        onRowSelectionChange: handleRowSelectionChange,
        onPaginationChange: commitPagination,
        state: {
            sorting,
            columnFilters,
            rowSelection,
            pagination: effectivePagination,
        },
    });

    const totalElements = table.getFilteredRowModel().rows.length;
    const clientTotalPages =
        totalElements === 0 ? 0 : Math.max(table.getPageCount(), 1);

    const resolvedPagination: PaginationMeta = useMemo(
        () =>
            isServerPagination
                ? pagination!
                : {
                    page: internalPagination.pageIndex + 1,
                    pageSize: internalPagination.pageSize,
                    totalElements,
                    totalPages: clientTotalPages,
                    hasPrevious: table.getCanPreviousPage(),
                    hasNext: table.getCanNextPage(),
                },
        [
            isServerPagination,
            pagination,
            internalPagination,
            totalElements,
            clientTotalPages,
            table,
        ]
    );

    const handlePageChange = (nextPage: number) => {
        if (isServerPagination) {
            onPageChange?.(nextPage);
        } else {
            setInternalPagination((prev) => ({
                ...prev,
                pageIndex: Math.max(nextPage - 1, 0),
            }));
        }
    };

    const handlePageSizeChange = (nextSize: number) => {
        if (isServerPagination) {
            onPageSizeChange?.(nextSize);
        } else {
            setInternalPagination({ pageIndex: 0, pageSize: nextSize });
        }
    };

    const rows = table.getRowModel().rows;
    const isRefreshing = isFetching && !isLoading;

    const selectedIds = useMemo(
        () => new Set(Object.keys(rowSelection).filter((key) => rowSelection[key])),
        [rowSelection]
    );

    const currentSelectedRows = useMemo(
        () =>
            data.filter((row, idx) => {
                const id = getRowId ? getRowId(row, idx) : String(idx);
                return selectedIds.has(id);
            }),
        [data, getRowId, selectedIds]
    );

    const selectedCount = selectedIds.size;

    return (
        <div className="space-y-3">
            <div
                className={cn(
                    "w-full min-w-0 overflow-hidden rounded-md border bg-card",
                    "[&_[data-slot=table-container]]:max-h-[500px]",
                    "[&_[data-slot=table-container]]:overflow-auto",
                    className
                )}
            >
                {selectable && selectedCount > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-accent/50 px-4 py-2 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="font-medium text-foreground tabular-nums">
                                Đã chọn {selectedCount} mục
                            </span>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
                                onClick={() => {
                                    setRowSelection({});
                                    onSelectionChange?.([]);
                                    onClearSelection?.();
                                }}
                            >
                                <X className="mr-1 h-3.5 w-3.5" />
                                Bỏ chọn
                            </Button>
                        </div>

                        {renderSelectionActions && (
                            <div className="flex flex-wrap items-center gap-2">
                                {renderSelectionActions(currentSelectedRows)}
                            </div>
                        )}
                    </div>
                )}
                <Table>
                    <TableHeader className="sticky top-0 z-10 bg-muted">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow
                                key={headerGroup.id}
                                className="hover:bg-transparent"
                            >
                                {headerGroup.headers.map((header) => {
                                    const col = header.column;
                                    const canSort = col.getCanSort();
                                    const sorted = col.getIsSorted();
                                    const sortKey =
                                        col.columnDef.meta?.sortKey ?? col.id;
                                    const align =
                                        col.columnDef.meta?.headerAlign ??
                                        col.columnDef.meta?.align;

                                    return (
                                        <TableHead
                                            key={header.id}
                                            className={cn(
                                                "h-10 whitespace-nowrap bg-muted text-xs font-medium text-muted-foreground first:pl-4 last:pr-4",
                                                getAlignClass(align)
                                            )}
                                        >
                                            <button
                                                type="button"
                                                disabled={!canSort}
                                                onClick={() => {
                                                    if (!canSort) return;
                                                    const nextSorting: SortingState =
                                                        sorted === "asc"
                                                            ? [
                                                                {
                                                                    id: sortKey,
                                                                    desc: true,
                                                                },
                                                            ]
                                                            : sorted === "desc"
                                                                ? []
                                                                : [
                                                                    {
                                                                        id: sortKey,
                                                                        desc: false,
                                                                    },
                                                                ];
                                                    commitSorting(nextSorting);
                                                }}
                                                className={cn(
                                                    "flex w-full items-center gap-1",
                                                    align === "right"
                                                        ? "justify-end text-right"
                                                        : align === "center"
                                                            ? "justify-center text-center"
                                                            : "justify-start text-left",
                                                    canSort
                                                        ? "cursor-pointer hover:text-foreground"
                                                        : "cursor-default"
                                                )}
                                            >
                                                {header.isPlaceholder ? null : (
                                                    <table.FlexRender
                                                        header={header}
                                                    />
                                                )}
                                                {canSort && (
                                                    <span className="shrink-0">
                                                        {sorted === "asc" ? (
                                                            <ArrowUp className="h-3.5 w-3.5" />
                                                        ) : sorted === "desc" ? (
                                                            <ArrowDown className="h-3.5 w-3.5" />
                                                        ) : (
                                                            <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />
                                                        )}
                                                    </span>
                                                )}
                                            </button>
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody
                        className={cn(
                            "transition-opacity",
                            isRefreshing && "opacity-60"
                        )}
                    >
                        {isLoading ? (
                            Array.from({ length: skeletonRows }).map(
                                (_, rowIndex) => (
                                    <TableRow
                                        key={`skeleton-${rowIndex}`}
                                        className="hover:bg-transparent"
                                    >
                                        {tableColumns.map((_, colIndex) => (
                                            <TableCell
                                                key={`skeleton-${rowIndex}-${colIndex}`}
                                                className="py-3 first:pl-4 last:pr-4"
                                            >
                                                <Skeleton className="h-4 w-full max-w-[180px]" />
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                )
                            )
                        ) : rows.length > 0 ? (
                            rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={
                                        row.getIsSelected()
                                            ? "selected"
                                            : undefined
                                    }
                                    className="transition-colors hover:bg-muted/50"
                                >
                                    {row.getVisibleCells().map((cell) => {
                                        const col = cell.column;
                                        return (
                                            <TableCell
                                                key={cell.id}
                                                className={cn(
                                                    "py-2.5 text-sm first:pl-4 last:pr-4",
                                                    getAlignClass(
                                                        col.columnDef.meta
                                                            ?.cellAlign ??
                                                        col.columnDef.meta
                                                            ?.align
                                                    )
                                                )}
                                            >
                                                <table.FlexRender cell={cell} />
                                            </TableCell>
                                        );
                                    })}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow className="hover:bg-transparent">
                                <TableCell
                                    colSpan={tableColumns.length}
                                    className="h-24 text-center text-sm text-muted-foreground"
                                >
                                    {emptyText}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <DataTablePagination
                pagination={resolvedPagination}
                pageSizeOptions={pageSizeOptions}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                disabled={isLoading || isRefreshing}
            />
        </div>
    );
}