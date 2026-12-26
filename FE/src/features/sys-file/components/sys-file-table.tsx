import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getSysFileColumns } from "../configs/columns";
import type { SysFile } from "../types";

interface SysFileTableProps {
    items: SysFile[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: SysFile) => void;
    onEdit: (item: SysFile) => void;
    onDelete: (item: SysFile) => void;
}

export function SysFileTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: SysFileTableProps) {
    const columns = useMemo(
        () =>
            getSysFileColumns({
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
            emptyText="Không tìm thấy sysfile phù hợp."
        />
    );
}
