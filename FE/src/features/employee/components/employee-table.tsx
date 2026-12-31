import { useMemo } from "react";
import type { SortingState } from "@tanstack/react-table";

import { DataTable, type SortParam } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getEmployeeColumns } from "../configs/columns";
import type { Employee } from "../types";

interface EmployeeTableProps {
    items: Employee[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    sorting?: SortingState;
    onSortingChange?: (sorting: SortingState) => void;
    onSortChange?: (sort: SortParam | null) => void;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: Employee) => void;
    onEdit: (item: Employee) => void;
    onDelete: (item: Employee) => void;
    className?: string;
}

export function EmployeeTable({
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
}: EmployeeTableProps) {
    const columns = useMemo(
        () =>
            getEmployeeColumns({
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
            emptyText="Không tìm thấy nhân viên phù hợp."
        />
    );
}
