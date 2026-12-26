import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getAttendanceRecordColumns } from "../configs/columns";
import type { AttendanceRecord } from "../types";

interface AttendanceRecordTableProps {
    items: AttendanceRecord[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: AttendanceRecord) => void;
    onEdit: (item: AttendanceRecord) => void;
    onDelete: (item: AttendanceRecord) => void;
}

export function AttendanceRecordTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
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
            columns={columns}
            data={items}
            pagination={pagination}
            isLoading={isLoading}
            isFetching={isFetching}
            getRowId={(row) => String(row.id)}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            emptyText="Không tìm thấy chấm công phù hợp."
        />
    );
}
