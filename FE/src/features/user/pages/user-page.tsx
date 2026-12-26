import { useCallback, useMemo, useState } from "react";
import type { SortingState } from "@tanstack/react-table";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    DataTableToolbar,
    type ToolbarFilterConfig,
    type ToolbarOption,
} from "@/components/ui/data-table";
import { useRoles } from "@/features/role";
import { useDebounce } from "@/hooks/use-debounce";
import { DEFAULT_PAGINATION } from "@/types/pagination.types";
import { DeleteUserDialog } from "../components/delete-user-dialog";
import { UserDetailDialog } from "../components/user-detail-dialog";
import { UserFormDialog } from "../components/user-form-dialog";
import { UsersTable } from "../components/users-table";
import { useUsers } from "../services/users.queries";
import type {
    User,
    UserActiveFilter,
    UserQueryParams,
    UserSearchField,
} from "../types";

const SEARCH_FIELDS: ToolbarOption[] = [
    { value: "fullName", label: "Họ tên" },
    { value: "username", label: "Tên đăng nhập" },
    { value: "email", label: "Email" },
    { value: "phoneNumber", label: "Số điện thoại" },
];

const ACTIVE_OPTIONS: ToolbarOption[] = [
    { value: "true", label: "Hoạt động" },
    { value: "false", label: "Đã khóa" },
];

const DEFAULT_PAGE_SIZE = 10;

export default function UsersPage() {
    // Pagination state (1-based, khớp BE PaginationUtils)
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

    // Filter state
    const [searchField, setSearchField] = useState<UserSearchField>("fullName");
    const [searchText, setSearchText] = useState("");
    const [roleFilter, setRoleFilter] = useState<string>("all");
    const [activeFilter, setActiveFilter] = useState<UserActiveFilter>("all");
    const [sorting, setSorting] = useState<SortingState>([]);

    const debouncedSearch = useDebounce(searchText, 350);

    // Dialog state
    const [formOpen, setFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [detailUserId, setDetailUserId] = useState<number | null>(null);
    const [deletingUser, setDeletingUser] = useState<User | null>(null);

    // Load danh sách vai trò từ API cho filter dropdown
    const { data: rolesData } = useRoles({ page: 1, pageSize: 100 });

    const roles = useMemo(
        () => rolesData?.items ?? [],
        [rolesData]
    );

    const roleOptions = useMemo<ToolbarOption[]>(
        () =>
            roles.map((role) => ({
                value: String(role.id),
                label: role.name,
            })),
        [roles]
    );

    // Build query params khớp BE UserFilter
    const queryParams = useMemo<UserQueryParams>(() => {
        const params: UserQueryParams = {
            page,
            pageSize,
        };

        const trimmed = debouncedSearch.trim();
        if (trimmed) {
            params[searchField] = trimmed;
        }

        if (roleFilter !== "all") {
            const roleId = Number(roleFilter);
            if (Number.isFinite(roleId) && roleId > 0) {
                params.roleId = roleId;
            }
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
    }, [page, pageSize, searchField, debouncedSearch, roleFilter, activeFilter, sorting]);

    const { data, isLoading, isFetching, isError, error, refetch } =
        useUsers(queryParams);

    const users = data?.items ?? [];
    const pagination = data?.pagination ?? {
        ...DEFAULT_PAGINATION,
        page,
        pageSize,
    };

    const handleSearchFieldChange = useCallback((value: string) => {
        setSearchField(value as UserSearchField);
        setPage(1);
    }, []);

    const handleSearchChange = useCallback((value: string) => {
        setSearchText(value);
        setPage(1);
    }, []);

    const handleRoleFilterChange = useCallback((value: string) => {
        setRoleFilter(value);
        setPage(1);
    }, []);

    const handleActiveFilterChange = useCallback((value: string) => {
        setActiveFilter(value as UserActiveFilter);
        setPage(1);
    }, []);

    const handleSortingChange = useCallback((nextSorting: SortingState) => {
        setSorting(nextSorting);
        setPage(1);
    }, []);

    const handleResetFilters = useCallback(() => {
        setSearchField("fullName");
        setSearchText("");
        setRoleFilter("all");
        setActiveFilter("all");
        setSorting([]);
        setPage(1);
    }, []);

    const toolbarFilters = useMemo<ToolbarFilterConfig[]>(
        () => [
            {
                key: "roleId",
                allLabel: "Tất cả vai trò",
                value: roleFilter,
                options: roleOptions,
                onChange: handleRoleFilterChange,
            },
            {
                key: "active",
                allLabel: "Tất cả trạng thái",
                value: activeFilter,
                options: ACTIVE_OPTIONS,
                onChange: handleActiveFilterChange,
            },
        ],
        [
            roleFilter,
            roleOptions,
            activeFilter,
            handleRoleFilterChange,
            handleActiveFilterChange,
        ]
    );

    const handlePageChange = useCallback((nextPage: number) => {
        setPage(nextPage);
    }, []);

    const handlePageSizeChange = useCallback((nextPageSize: number) => {
        setPageSize(nextPageSize);
        setPage(1);
    }, []);

    const handleCreate = useCallback(() => {
        setEditingUser(null);
        setFormOpen(true);
    }, []);

    const handleEdit = useCallback((user: User) => {
        setEditingUser(user);
        setFormOpen(true);
    }, []);

    const handleDetail = useCallback((user: User) => {
        setDetailUserId(user.id);
    }, []);

    const handleDelete = useCallback((user: User) => {
        setDeletingUser(user);
    }, []);

    const handleDeleted = useCallback(() => {
        // Nếu xóa bản ghi cuối cùng ở trang > 1, lùi về trang trước
        if (users.length === 1 && page > 1) {
            setPage((prev) => Math.max(prev - 1, 1));
        }
    }, [users.length, page]);

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Quản lý người dùng
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Xem, tìm kiếm, thêm mới, cập nhật và khóa tài khoản.
                    </p>
                </div>

                <Button type="button" onClick={handleCreate}>
                    <Plus className="mr-2 h-4 w-4" />
                    Thêm người dùng
                </Button>
            </div>

            {/* Toolbar: Search + Filters (dùng chung DataTableToolbar) */}
            <DataTableToolbar
                searchFields={SEARCH_FIELDS}
                searchField={searchField}
                onSearchFieldChange={handleSearchFieldChange}
                searchValue={searchText}
                onSearchChange={handleSearchChange}
                filters={toolbarFilters}
                onResetFilters={handleResetFilters}
            />

            {/* Content */}
            {isError ? (
                <div className="flex flex-col items-start gap-3 rounded-md border border-destructive/40 bg-destructive/10 p-4">
                    <p className="text-sm text-destructive">
                        {error instanceof Error
                            ? error.message
                            : "Không thể tải danh sách người dùng."}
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
                <UsersTable
                    className="[&_[data-slot=table-container]]:max-h-[650px]"
                    users={users}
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

            {/* Create / Edit */}
            <UserFormDialog
                open={formOpen}
                onOpenChange={setFormOpen}
                user={editingUser}
            />

            {/* Detail */}
            <UserDetailDialog
                userId={detailUserId}
                onClose={() => setDetailUserId(null)}
            />

            {/* Delete */}
            <DeleteUserDialog
                user={deletingUser}
                onClose={() => setDeletingUser(null)}
                onDeleted={handleDeleted}
            />
        </div>
    );
}
