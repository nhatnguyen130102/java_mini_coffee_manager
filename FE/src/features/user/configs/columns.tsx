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
import { formatDate } from "@/lib/format";
import type { User } from "../types";

const columnHelper = createColumnHelper<DataTableFeatures, User>();

export interface UserColumnActions {
    onDetail: (user: User) => void;
    onEdit: (user: User) => void;
    onDelete: (user: User) => void;
}

export function getUserColumns({
    onDetail,
    onEdit,
    onDelete,
}: UserColumnActions) {
    return columnHelper.columns([
        columnHelper.accessor("id", {
            header: "ID",
            meta: { align: "left" },
        }),

        columnHelper.accessor("username", {
            header: "Tên đăng nhập",
            cell: ({ getValue }) => (
                <span className="font-medium text-foreground">
                    {getValue() || "--"}
                </span>
            ),
            meta: { align: "left" },
        }),

        columnHelper.accessor("fullName", {
            header: "Họ tên",
            cell: ({ getValue }) => getValue() || "--",
            meta: { align: "left" },
        }),

        columnHelper.accessor("email", {
            header: "Email",
            cell: ({ getValue }) => getValue() || "--",
            meta: { align: "left" },
        }),

        columnHelper.accessor("phoneNumber", {
            header: "Số điện thoại",
            cell: ({ getValue }) => getValue() || "--",
            meta: { align: "left" },
        }),

        columnHelper.accessor("roleName", {
            header: "Vai trò",
            enableSorting: false,
            cell: ({ getValue }) => (
                <Badge variant="outline">{getValue() || "--"}</Badge>
            ),
            meta: { align: "left" },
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
                const user = row.original;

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
                                        aria-label={`Thao tác cho ${user.username}`}
                                    />
                                }
                            >
                                <MoreHorizontal className="h-4 w-4" />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-36">
                                <DropdownMenuItem onClick={() => onDetail(user)}>
                                    <Eye className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Chi tiết</span>
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={() => onEdit(user)}>
                                    <Pencil className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Sửa</span>
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    onClick={() => onDelete(user)}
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
