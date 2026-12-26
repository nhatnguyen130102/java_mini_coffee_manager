import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getSalaryStructureColumns } from "../configs/columns";
import type { SalaryStructure } from "../types";

interface SalaryStructureTableProps {
    items: SalaryStructure[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: SalaryStructure) => void;
    onEdit: (item: SalaryStructure) => void;
    onDelete: (item: SalaryStructure) => void;
}

export function SalaryStructureTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: SalaryStructureTableProps) {
    const columns = useMemo(
        () =>
            getSalaryStructureColumns({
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
            emptyText="Không tìm thấy cơ cấu lương phù hợp."
        />
    );
}
