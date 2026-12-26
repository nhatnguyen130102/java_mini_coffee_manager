import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getInventoryTransactionColumns } from "../configs/columns";
import type { InventoryTransaction } from "../types";

interface InventoryTransactionTableProps {
    items: InventoryTransaction[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: InventoryTransaction) => void;
    onEdit: (item: InventoryTransaction) => void;
    onDelete: (item: InventoryTransaction) => void;
}

export function InventoryTransactionTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: InventoryTransactionTableProps) {
    const columns = useMemo(
        () =>
            getInventoryTransactionColumns({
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
            emptyText="Không tìm thấy giao dịch kho phù hợp."
        />
    );
}
