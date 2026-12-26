import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Ingredient } from "../types";

export const ingredientDetailConfig: EntityDetailConfig<Ingredient> = {
    title: "Chi tiết nguyên liệu",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "name",
                    label: "Tên",
                },
                {
                    key: "unit",
                    label: "Đơn vị",
                },
                {
                    key: "stockQuantity",
                    label: "Stock Quantity",
                    type: "number",
                },
                {
                    key: "minStockLevel",
                    label: "Min Stock Level",
                    type: "number",
                },
                {
                    key: "unitCost",
                    label: "Unit Cost",
                    type: "number",
                },
                {
                    key: "supplier",
                    path: "supplier.name",
                    label: "Nhà cung cấp",
                    type: "badge",
                },
            ],
        },
        {
            title: "Thông tin hệ thống",
            fields: [
                {
                    key: "id",
                    label: "ID",
                    type: "number",
                },
                {
                    key: "code",
                    label: "Mã",
                },
                {
                    key: "active",
                    label: "Trạng thái",
                    type: "boolean",
                },
                {
                    key: "createdAt",
                    label: "Ngày tạo",
                    type: "datetime",
                },
                {
                    key: "updatedAt",
                    label: "Ngày cập nhật",
                    type: "datetime",
                },
            ],
        },
    ],
};
