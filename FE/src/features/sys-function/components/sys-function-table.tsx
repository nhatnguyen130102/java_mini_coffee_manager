import { useMemo } from "react";
import type { SortingState } from "@tanstack/react-table";

import { DataTable, type SortParam } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getSysFunctionColumns } from "../configs/columns";
import type { SysFunction } from "../types";

interface SysFunctionTableProps {
    items: SysFunction[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    sorting?: SortingState;
    onSortingChange?: (sorting: SortingState) => void;
    onSortChange?: (sort: SortParam | null) => void;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: SysFunction) => void;
    onEdit: (item: SysFunction) => void;
    onDelete: (item: SysFunction) => void;
    className?: string;
}

export function SysFunctionTable({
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
}: SysFunctionTableProps) {
    const columns = useMemo(
        () =>
            getSysFunctionColumns({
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
            emptyText="Không tìm thấy sysfunction phù hợp."
        />
    );
}
