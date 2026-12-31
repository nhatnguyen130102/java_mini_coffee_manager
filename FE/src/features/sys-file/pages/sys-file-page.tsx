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
import { SysFileDeleteDialog } from "../components/sys-file-delete-dialog";
import { SysFileDetailDialog } from "../components/sys-file-detail-dialog";
import { SysFileFormDialog } from "../components/sys-file-form-dialog";
import { SysFileTable } from "../components/sys-file-table";
import { useIdxSysFileName } from "../services/sys-file.queries";
import type {
    SysFile,
    SysFileActiveFilter,
    SysFileQueryParams,
    SysFileSearchField,
} from "../types";

const SEARCH_FIELDS: ToolbarOption[] = [
    { value: "fileName", label: "File Name" },
    { value: "storedName", label: "Stored Name" },
    { value: "filePath", label: "File Path" },
    { value: "fileType", label: "File Type" },
    { value: "mimeType", label: "Mime Type" },
    { value: "extension", label: "Extension" },
    { value: "description", label: "Mô tả" },
];

const ACTIVE_OPTIONS: ToolbarOption[] = [
    { value: "true", label: "Hoạt động" },
    { value: "false", label: "Đã khóa" },
];

const DEFAULT_PAGE_SIZE = 10;

export default function SysFilePage() {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

    const [searchField, setSearchField] =
        useState<SysFileSearchField>("fileName");
    const [searchText, setSearchText] = useState("");
    const [activeFilter, setActiveFilter] = useState<SysFileActiveFilter>("all");
    const [sorting, setSorting] = useState<SortingState>([]);

    const debouncedSearch = useDebounce(searchText, 350);

    const [formOpen, setFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<SysFile | null>(null);
    const [detailItemId, setDetailItemId] = useState<number | null>(null);
    const [deletingItem, setDeletingItem] = useState<SysFile | null>(null);

    const queryParams = useMemo<SysFileQueryParams>(() => {
        const params: SysFileQueryParams = {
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
        useIdxSysFileName(queryParams);

    const items = data?.items ?? [];
    const pagination = data?.pagination ?? {
        ...DEFAULT_PAGINATION,
        page,
        pageSize,
    };

    const handleSearchFieldChange = useCallback((value: string) => {
        setSearchField(value as SysFileSearchField);
        setPage(1);
    }, []);

    const handleSearchChange = useCallback((value: string) => {
        setSearchText(value);
        setPage(1);
    }, []);

    const handleActiveFilterChange = useCallback((value: string) => {
        setActiveFilter(value as SysFileActiveFilter);
        setPage(1);
    }, []);

    const handleSortingChange = useCallback((nextSorting: SortingState) => {
        setSorting(nextSorting);
        setPage(1);
    }, []);

    const handleResetFilters = useCallback(() => {
        setSearchField("fileName");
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

    const handleEdit = useCallback((item: SysFile) => {
        setEditingItem(item);
        setFormOpen(true);
    }, []);

    const handleDetail = useCallback((item: SysFile) => {
        setDetailItemId(item.id);
    }, []);

    const handleDelete = useCallback((item: SysFile) => {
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
                        Quản lý sysfile
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Xem, tìm kiếm, thêm mới, cập nhật và xóa sysfile.
                    </p>
                </div>

                <Button type="button" onClick={handleCreate}>
                    <Plus className="mr-2 h-4 w-4" />
                    Thêm sysfile
                </Button>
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
                            : "Không thể tải danh sách sysfile."}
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
                <SysFileTable
                    className="[&_[data-slot=table-container]]:max-h-[650px]"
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

            <SysFileFormDialog
                open={formOpen}
                onOpenChange={setFormOpen}
                item={editingItem}
            />

            <SysFileDetailDialog
                itemId={detailItemId}
                onClose={() => setDetailItemId(null)}
            />

            <SysFileDeleteDialog
                item={deletingItem}
                onClose={() => setDeletingItem(null)}
                onDeleted={handleDeleted}
            />
        </div>
    );
}
