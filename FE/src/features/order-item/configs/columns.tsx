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
import type { OrderItem } from "../types";

const columnHelper = createColumnHelper<DataTableFeatures, OrderItem>();

export interface OrderItemColumnActions {
    onDetail: (item: OrderItem) => void;
    onEdit: (item: OrderItem) => void;
    onDelete: (item: OrderItem) => void;
}

export function getOrderItemColumns({
    onDetail,
    onEdit,
    onDelete,
}: OrderItemColumnActions) {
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
        columnHelper.accessor("note", {
            header: "Ghi chú",
            cell: ({ getValue }) => {
                const value = getValue();
                return value === null || value === undefined || value === ""
                    ? "--"
                    : String(value);
            },
            meta: { align: "left" },
        }),
        columnHelper.accessor("quantity", {
            header: "Số lượng",
            cell: ({ getValue }) => {
                const value = getValue();
                return value === null || value === undefined || value === ""
                    ? "--"
                    : String(value);
            },
            meta: { align: "left" },
        }),
        columnHelper.accessor("unitPrice", {
            header: "Unit Price",
            cell: ({ getValue }) => formatCurrency(getValue()),
            meta: { align: "right" },
        }),
        columnHelper.accessor("discountAmount", {
            header: "Discount Amount",
            cell: ({ getValue }) => formatCurrency(getValue()),
            meta: { align: "right" },
        }),
        columnHelper.accessor("lineTotal", {
            header: "Line Total",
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
