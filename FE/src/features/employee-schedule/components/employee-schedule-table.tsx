import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getEmployeeScheduleColumns } from "../configs/columns";
import type { EmployeeSchedule } from "../types";

interface EmployeeScheduleTableProps {
    items: EmployeeSchedule[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: EmployeeSchedule) => void;
    onEdit: (item: EmployeeSchedule) => void;
    onDelete: (item: EmployeeSchedule) => void;
}

export function EmployeeScheduleTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: EmployeeScheduleTableProps) {
    const columns = useMemo(
        () =>
            getEmployeeScheduleColumns({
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
            emptyText="Không tìm thấy lịch làm việc phù hợp."
        />
    );
}
