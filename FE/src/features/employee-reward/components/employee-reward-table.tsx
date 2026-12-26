import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getEmployeeRewardColumns } from "../configs/columns";
import type { EmployeeReward } from "../types";

interface EmployeeRewardTableProps {
    items: EmployeeReward[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: EmployeeReward) => void;
    onEdit: (item: EmployeeReward) => void;
    onDelete: (item: EmployeeReward) => void;
}

export function EmployeeRewardTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: EmployeeRewardTableProps) {
    const columns = useMemo(
        () =>
            getEmployeeRewardColumns({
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
            emptyText="Không tìm thấy khen thưởng phù hợp."
        />
    );
}
