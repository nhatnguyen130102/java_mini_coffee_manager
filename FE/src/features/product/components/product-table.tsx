import { useEffect, useMemo, useState } from "react";
import type { SortingState } from "@tanstack/react-table";

import { DataTable, type SortParam } from "@/components/ui/data-table";
import type { PaginationMeta } from "@/types/api.types";
import { getProductColumns } from "../configs/columns";
import type { Product } from "../types";

interface ProductTableProps {
    items: Product[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    sorting?: SortingState;
    onSortingChange?: (sorting: SortingState) => void;
    onSortChange?: (sort: SortParam | null) => void;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: Product) => void;
    onEdit: (item: Product) => void;
    onDelete: (item: Product) => void;
    className?: string;
}

export function ProductTable({
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    sorting,
    onSortingChange,
    onSortChange,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
    className,
}: ProductTableProps) {
    const [selectProducts, setSelectProducts] = useState<Product[]>([]);

    useEffect(() => {
        console.log("SELECTPRODUCTSSSSSS", selectProducts)
    }, [selectProducts])

    const columns = useMemo(
        () =>
            getProductColumns({
                onDetail,
                onEdit,
                onDelete,
            }),
        [onDetail, onEdit, onDelete]
    );

    return (
        <DataTable
            className={className}
            columns={columns}
            data={items}
            pagination={pagination}
            isLoading={isLoading}
            isFetching={isFetching}
            getRowId={(row) => String(row.id)}
            sorting={sorting}
            onSortingChange={onSortingChange}
            onSortChange={onSortChange}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            emptyText="Không tìm thấy sản phẩm phù hợp."
            selectable
            onSelectionChange={setSelectProducts}
        />
    );
}
