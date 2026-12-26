import { useCallback, useMemo, useState } from "react";
import type { SortingState } from "@tanstack/react-table";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    DataTableToolbar,
    type ToolbarFilterConfig,
    type ToolbarOption,
} from "@/components/ui/data-table";
import { useDebounce } from "@/hooks/use-debounce";
import { DEFAULT_PAGINATION } from "@/types/pagination.types";
import { SysFunctionDeleteDialog } from "../components/sys-function-delete-dialog";
import { SysFunctionDetailDialog } from "../components/sys-function-detail-dialog";
import { SysFunctionFormDialog } from "../components/sys-function-form-dialog";
import { SysFunctionTable } from "../components/sys-function-table";
import { SysFunctionScanAPI } from "../components/sys-function-scan-api";
import { useIdxSysFunctionModule } from "../services/sys-function.queries";
import type {
    SysFunction,
    SysFunctionActiveFilter,
    SysFunctionQueryParams,
    SysFunctionSearchField,
} from "../types";

const SEARCH_FIELDS: ToolbarOption[] = [
    { value: "name", label: "Tên" },
    { value: "description", label: "Mô tả" },
    { value: "apiPath", label: "Api Path" },
    { value: "httpMethod", label: "Http Method" },
    { value: "module", label: "Module" },
    { value: "permission", label: "Permission" },
];

const ACTIVE_OPTIONS: ToolbarOption[] = [
    { value: "true", label: "Hoạt động" },
    { value: "false", label: "Đã khóa" },
];

const DEFAULT_PAGE_SIZE = 10;

export default function SysFunctionPage() {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

    const [searchField, setSearchField] =
        useState<SysFunctionSearchField>("name");
    const [searchText, setSearchText] = useState("");
    const [activeFilter, setActiveFilter] =
        useState<SysFunctionActiveFilter>("all");
    const [sorting, setSorting] = useState<SortingState>([]);

    const debouncedSearch = useDebounce(searchText, 350);

    const [formOpen, setFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<SysFunction | null>(null);
    const [detailItemId, setDetailItemId] = useState<number | null>(null);
    const [deletingItem, setDeletingItem] = useState<SysFunction | null>(null);

    const queryParams = useMemo<SysFunctionQueryParams>(() => {
        const params: SysFunctionQueryParams = {
            page,
            pageSize,
        };

        const trimmed = debouncedSearch.trim();
        if (trimmed) {
            params[searchField] = trimmed;
        }

        if (activeFilter !== "all") {
            params.active = activeFilter === "true";
        }

        const primarySort = sorting[0];
        if (primarySort) {
            params.sortBy = primarySort.id;
            params.sortDir = primarySort.desc ? "desc" : "asc";
        }

        return params;
    }, [page, pageSize, searchField, debouncedSearch, activeFilter, sorting]);

    const { data, isLoading, isFetching, isError, error, refetch } =
        useIdxSysFunctionModule(queryParams);

    const items = data?.items ?? [];
    const pagination = data?.pagination ?? {
        ...DEFAULT_PAGINATION,
        page,
        pageSize,
    };

    const handleSearchFieldChange = useCallback((value: string) => {
        setSearchField(value as SysFunctionSearchField);
        setPage(1);
    }, []);

    const handleSearchChange = useCallback((value: string) => {
        setSearchText(value);
        setPage(1);
    }, []);

    const handleActiveFilterChange = useCallback((value: string) => {
        setActiveFilter(value as SysFunctionActiveFilter);
        setPage(1);
    }, []);

    const handleSortingChange = useCallback((nextSorting: SortingState) => {
        setSorting(nextSorting);
        setPage(1);
    }, []);

    const handleResetFilters = useCallback(() => {
        setSearchField("name");
        setSearchText("");
        setActiveFilter("all");
        setSorting([]);
        setPage(1);
    }, []);

    const toolbarFilters = useMemo<ToolbarFilterConfig[]>(
        () => [
            {
                key: "active",
                allLabel: "Tất cả trạng thái",
                value: activeFilter,
                options: ACTIVE_OPTIONS,
                onChange: handleActiveFilterChange,
            },
        ],
        [activeFilter, handleActiveFilterChange]
    );

    const handlePageChange = useCallback((nextPage: number) => {
        setPage(nextPage);
    }, []);

    const handlePageSizeChange = useCallback((nextPageSize: number) => {
        setPageSize(nextPageSize);
        setPage(1);
    }, []);

    const handleCreate = useCallback(() => {
        setEditingItem(null);
        setFormOpen(true);
    }, []);

    const handleEdit = useCallback((item: SysFunction) => {
        setEditingItem(item);
        setFormOpen(true);
    }, []);

    const handleDetail = useCallback((item: SysFunction) => {
        setDetailItemId(item.id);
    }, []);

    const handleDelete = useCallback((item: SysFunction) => {
        setDeletingItem(item);
    }, []);

    const handleDeleted = useCallback(() => {
        if (items.length === 1 && page > 1) {
            setPage((prev) => Math.max(prev - 1, 1));
        }
    }, [items.length, page]);

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Quản lý sysfunction
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Xem, tìm kiếm, thêm mới, cập nhật và xóa sysfunction.
                    </p>
                </div>
                <div className="flex flex-row gap-2">
                    <SysFunctionScanAPI />

                    <Button type="button" onClick={handleCreate}>
                        <Plus className="mr-2 h-4 w-4" />
                        Thêm sysfunction
                    </Button>
                </div>
            </div>

            <DataTableToolbar
                searchFields={SEARCH_FIELDS}
                searchField={searchField}
                onSearchFieldChange={handleSearchFieldChange}
                searchValue={searchText}
                onSearchChange={handleSearchChange}
                filters={toolbarFilters}
                onResetFilters={handleResetFilters}
            />

            {isError ? (
                <div className="flex flex-col items-start gap-3 rounded-md border border-destructive/40 bg-destructive/10 p-4">
                    <p className="text-sm text-destructive">
                        {error instanceof Error
                            ? error.message
                            : "Không thể tải danh sách sysfunction."}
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
            ) : (
                <SysFunctionTable
                    items={items}
                    pagination={pagination}
                    isLoading={isLoading}
                    isFetching={isFetching}
                    sorting={sorting}
                    onSortingChange={handleSortingChange}
                    onPageChange={handlePageChange}
                    onPageSizeChange={handlePageSizeChange}
                    onDetail={handleDetail}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}

            <SysFunctionFormDialog
                open={formOpen}
                onOpenChange={setFormOpen}
                item={editingItem}
            />

            <SysFunctionDetailDialog
                itemId={detailItemId}
                onClose={() => setDetailItemId(null)}
            />

            <SysFunctionDeleteDialog
                item={deletingItem}
                onClose={() => setDeletingItem(null)}
                onDeleted={handleDeleted}
            />
        </div>
    );
}