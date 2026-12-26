import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getEmployeeNotificationColumns } from "../configs/columns";
import type { EmployeeNotification } from "../types";

interface EmployeeNotificationTableProps {
    items: EmployeeNotification[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: EmployeeNotification) => void;
    onEdit: (item: EmployeeNotification) => void;
    onDelete: (item: EmployeeNotification) => void;
}

export function EmployeeNotificationTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: EmployeeNotificationTableProps) {
    const columns = useMemo(
        () =>
            getEmployeeNotificationColumns({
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
            emptyText="Không tìm thấy thông báo nhân viên phù hợp."
        />
    );
}
