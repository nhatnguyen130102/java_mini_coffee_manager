import { createColumnHelper } from "@tanstack/react-table";
import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DataTableFeatures } from "@/components/ui/data-table";
import { formatDate, formatCurrency } from "@/lib/format";
import type { Product } from "../types";

const columnHelper = createColumnHelper<DataTableFeatures, Product>();

export interface ProductColumnActions {
    onDetail: (item: Product) => void;
    onEdit: (item: Product) => void;
    onDelete: (item: Product) => void;
}

export function getProductColumns({
    onDetail,
    onEdit,
    onDelete,
}: ProductColumnActions) {
    return columnHelper.columns([
        columnHelper.accessor("id", {
            header: "ID",
            meta: { align: "left" },
        }),
        columnHelper.accessor("code", {
            header: "Mã",
            cell: ({ getValue }) => getValue() || "--",
            meta: { align: "left" },
        }),
        columnHelper.accessor("name", {
            header: "Tên",
            cell: ({ getValue }) => {
                const value = getValue();
                return value === null || value === undefined || value === ""
                    ? "--"
                    : String(value);
            },
            meta: { align: "left" },
        }),
        columnHelper.accessor("unit.name", {
            header: "Đơn vị",
            cell: ({ getValue }) => {
                const value = getValue();
                return value === null || value === undefined || value === ""
                    ? "--"
                    : String(value);
            },
            meta: { align: "left" },
        }),
        columnHelper.accessor("category.name", {
            header: "Danh mục",
            cell: ({ getValue }) => {
                const value = getValue();
                return value === null || value === undefined || value === ""
                    ? "--"
                    : String(value);
            },
            meta: { align: "left" },
        }),
        columnHelper.accessor("description", {
            header: "Mô tả",
            cell: ({ getValue }) => {
                const value = getValue();
                return value === null || value === undefined || value === ""
                    ? "--"
                    : String(value);
            },
            meta: { align: "left" },
        }),
        columnHelper.accessor("price", {
            header: "Giá bán",
            cell: ({ getValue }) => formatCurrency(getValue()),
            meta: { align: "right" },
        }),
        columnHelper.accessor("costPrice", {
            header: "Giá vốn",
            cell: ({ getValue }) => formatCurrency(getValue()),
            meta: { align: "right" },
        }),
        columnHelper.accessor("active", {
            header: "Trạng thái",
            cell: ({ getValue }) => {
                const isActive = getValue();
                return (
                    <Badge variant={isActive ? "default" : "secondary"}>
                        {isActive ? "Hoạt động" : "Đã khóa"}
                    </Badge>
                );
            },
            meta: { align: "center" },
        }),
        columnHelper.accessor("createdAt", {
            header: "Ngày tạo",
            cell: ({ getValue }) => formatDate(getValue()),
            meta: { align: "left" },
        }),
        columnHelper.display({
            id: "actions",
            header: "Thao tác",
            meta: { align: "right" },
            cell: ({ row }) => {
                const item = row.original;

                return (
                    <div className="flex justify-end">
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                        aria-label={`Thao tác cho #${item.id}`}
                                    />
                                }
                            >
                                <MoreHorizontal className="h-4 w-4" />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-36">
                                <DropdownMenuItem onClick={() => onDetail(item)}>
                                    <Eye className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Chi tiết</span>
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={() => onEdit(item)}>
                                    <Pencil className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Sửa</span>
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    onClick={() => onDelete(item)}
                                    className="text-destructive focus:text-destructive"
                                >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    <span>Xóa</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        }),
    ]);
}
