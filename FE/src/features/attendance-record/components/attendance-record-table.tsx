import { useMemo } from "react";
import type { SortingState } from "@tanstack/react-table";

import { DataTable, type SortParam } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getAttendanceRecordColumns } from "../configs/columns";
import type { AttendanceRecord } from "../types";

interface AttendanceRecordTableProps {
    items: AttendanceRecord[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    sorting?: SortingState;
    onSortingChange?: (sorting: SortingState) => void;
    onSortChange?: (sort: SortParam | null) => void;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: AttendanceRecord) => void;
    onEdit: (item: AttendanceRecord) => void;
    onDelete: (item: AttendanceRecord) => void;
    className?: string;
}

export function AttendanceRecordTable({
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
}: AttendanceRecordTableProps) {
    const columns = useMemo(
        () =>
            getAttendanceRecordColumns({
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
            emptyText="Không tìm thấy chấm công phù hợp."
        />
    );
}
