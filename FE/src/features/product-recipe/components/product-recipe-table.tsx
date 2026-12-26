import { useMemo } from "react";

import { DataTable } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getProductRecipeColumns } from "../configs/columns";
import type { ProductRecipe } from "../types";

interface ProductRecipeTableProps {
    items: ProductRecipe[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: ProductRecipe) => void;
    onEdit: (item: ProductRecipe) => void;
    onDelete: (item: ProductRecipe) => void;
}

export function ProductRecipeTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}: ProductRecipeTableProps) {
    const columns = useMemo(
        () =>
            getProductRecipeColumns({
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
            emptyText="Không tìm thấy công thức pha chế phù hợp."
        />
    );
}
