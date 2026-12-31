import { useMemo } from "react";
import type { SortingState } from "@tanstack/react-table";

import { DataTable, type SortParam } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getRoleColumns } from "../configs/columns";
import type { Role } from "../types";

interface RoleTableProps {
    items: Role[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    sorting?: SortingState;
    onSortingChange?: (sorting: SortingState) => void;
    onSortChange?: (sort: SortParam | null) => void;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: Role) => void;
    onEdit: (item: Role) => void;
    onDelete: (item: Role) => void;
    className?: string;
}

export function RoleTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    sorting,
    onSortingChange,
    onSortChange,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
    className,
}: RoleTableProps) {
    const columns = useMemo(
        () =>
            getRoleColumns({
                onDetail,
                onEdit,
                onDelete,
            }),
        [onDetail, onEdit, onDelete]
    );

    return (
        <DataTable
            className={className}
            columns={columns}
            data={items}
            pagination={pagination}
            isLoading={isLoading}
            isFetching={isFetching}
            getRowId={(row) => String(row.id)}
            sorting={sorting}
            onSortingChange={onSortingChange}
            onSortChange={onSortChange}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            emptyText="Không tìm thấy vai trò phù hợp."
        />
    );
}
