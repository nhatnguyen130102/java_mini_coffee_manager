import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getEmployeeViolationColumns } from "../configs/columns";
import type { EmployeeViolation } from "../types";

interface EmployeeViolationTableProps {
    items: EmployeeViolation[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: EmployeeViolation) => void;
    onEdit: (item: EmployeeViolation) => void;
    onDelete: (item: EmployeeViolation) => void;
}

export function EmployeeViolationTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: EmployeeViolationTableProps) {
    const columns = useMemo(
        () =>
            getEmployeeViolationColumns({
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
            emptyText="Không tìm thấy vi phạm phù hợp."
        />
    );
}
