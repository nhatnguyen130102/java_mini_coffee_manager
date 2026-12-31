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
import { EmployeeRewardDeleteDialog } from "../components/employee-reward-delete-dialog";
import { EmployeeRewardDetailDialog } from "../components/employee-reward-detail-dialog";
import { EmployeeRewardFormDialog } from "../components/employee-reward-form-dialog";
import { EmployeeRewardTable } from "../components/employee-reward-table";
import { useEmployeeRewards } from "../services/employee-reward.queries";
import type {
    EmployeeReward,
    EmployeeRewardActiveFilter,
    EmployeeRewardQueryParams,
    EmployeeRewardSearchField,
} from "../types";

const SEARCH_FIELDS: ToolbarOption[] = [
    { value: "rewardType", label: "Reward Type" },
    { value: "description", label: "Mô tả" },
    { value: "status", label: "Trạng thái" },
];

const ACTIVE_OPTIONS: ToolbarOption[] = [
    { value: "true", label: "Hoạt động" },
    { value: "false", label: "Đã khóa" },
];

const DEFAULT_PAGE_SIZE = 10;

export default function EmployeeRewardPage() {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

    const [searchField, setSearchField] =
        useState<EmployeeRewardSearchField>("rewardType");
    const [searchText, setSearchText] = useState("");
    const [activeFilter, setActiveFilter] = useState<EmployeeRewardActiveFilter>("all");
    const [sorting, setSorting] = useState<SortingState>([]);

    const debouncedSearch = useDebounce(searchText, 350);

    const [formOpen, setFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<EmployeeReward | null>(null);
    const [detailItemId, setDetailItemId] = useState<number | null>(null);
    const [deletingItem, setDeletingItem] = useState<EmployeeReward | null>(null);

    const queryParams = useMemo<EmployeeRewardQueryParams>(() => {
        const params: EmployeeRewardQueryParams = {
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
        useEmployeeRewards(queryParams);

    const items = data?.items ?? [];
    const pagination = data?.pagination ?? {
        ...DEFAULT_PAGINATION,
        page,
        pageSize,
    };

    const handleSearchFieldChange = useCallback((value: string) => {
        setSearchField(value as EmployeeRewardSearchField);
        setPage(1);
    }, []);

    const handleSearchChange = useCallback((value: string) => {
        setSearchText(value);
        setPage(1);
    }, []);

    const handleActiveFilterChange = useCallback((value: string) => {
        setActiveFilter(value as EmployeeRewardActiveFilter);
        setPage(1);
    }, []);

    const handleSortingChange = useCallback((nextSorting: SortingState) => {
        setSorting(nextSorting);
        setPage(1);
    }, []);

    const handleResetFilters = useCallback(() => {
        setSearchField("rewardType");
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

    const handleEdit = useCallback((item: EmployeeReward) => {
        setEditingItem(item);
        setFormOpen(true);
    }, []);

    const handleDetail = useCallback((item: EmployeeReward) => {
        setDetailItemId(item.id);
    }, []);

    const handleDelete = useCallback((item: EmployeeReward) => {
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
                        Quản lý khen thưởng
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Xem, tìm kiếm, thêm mới, cập nhật và xóa khen thưởng.
                    </p>
                </div>

                <Button type="button" onClick={handleCreate}>
                    <Plus className="mr-2 h-4 w-4" />
                    Thêm khen thưởng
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
                            : "Không thể tải danh sách khen thưởng."}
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
                <EmployeeRewardTable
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

            <EmployeeRewardFormDialog
                open={formOpen}
                onOpenChange={setFormOpen}
                item={editingItem}
            />

            <EmployeeRewardDetailDialog
                itemId={detailItemId}
                onClose={() => setDetailItemId(null)}
            />

            <EmployeeRewardDeleteDialog
                item={deletingItem}
                onClose={() => setDeletingItem(null)}
                onDeleted={handleDeleted}
            />
        </div>
    );
}
