import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getNotificationColumns } from "../configs/columns";
import type { Notification } from "../types";

interface NotificationTableProps {
    items: Notification[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: Notification) => void;
    onEdit: (item: Notification) => void;
    onDelete: (item: Notification) => void;
}

export function NotificationTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: NotificationTableProps) {
    const columns = useMemo(
        () =>
            getNotificationColumns({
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
            emptyText="Không tìm thấy thông báo phù hợp."
        />
    );
}
