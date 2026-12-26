import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { InventoryTransaction } from "../types";

export const inventoryTransactionDetailConfig: EntityDetailConfig<InventoryTransaction> = {
    title: "Chi tiết giao dịch kho",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "ingredient",
                    path: "ingredient.name",
                    label: "Nguyên liệu",
                    type: "badge",
                },
                {
                    key: "supplier",
                    path: "supplier.name",
                    label: "Nhà cung cấp",
                    type: "badge",
                },
                {
                    key: "performedBy",
                    path: "performedBy.name",
                    label: "Performed By",
                    type: "badge",
                },
                {
                    key: "transactionType",
                    label: "Transaction Type",
                },
                {
                    key: "quantity",
                    label: "Số lượng",
                    type: "number",
                },
                {
                    key: "unitCost",
                    label: "Unit Cost",
                    type: "number",
                },
                {
                    key: "balanceAfter",
                    label: "Balance After",
                    type: "number",
                },
                {
                    key: "referenceCode",
                    label: "Reference Code",
                },
                {
                    key: "transactionDate",
                    label: "Transaction Date",
                    type: "datetime",
                },
                {
                    key: "note",
                    label: "Ghi chú",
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
