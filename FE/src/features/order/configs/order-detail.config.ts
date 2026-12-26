import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Order } from "../types";

export const orderDetailConfig: EntityDetailConfig<Order> = {
    title: "Chi tiết đơn hàng",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "cashier",
                    path: "cashier.name",
                    label: "Cashier",
                    type: "badge",
                },
                {
                    key: "orderTime",
                    label: "Order Time",
                    type: "datetime",
                },
                {
                    key: "tableNumber",
                    label: "Table Number",
                },
                {
                    key: "orderType",
                    label: "Order Type",
                },
                {
                    key: "subtotal",
                    label: "Subtotal",
                    type: "number",
                },
                {
                    key: "discountAmount",
                    label: "Discount Amount",
                    type: "number",
                },
                {
                    key: "taxAmount",
                    label: "Tax Amount",
                    type: "number",
                },
                {
                    key: "totalAmount",
                    label: "Tổng tiền",
                    type: "number",
                },
                {
                    key: "status",
                    label: "Trạng thái",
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
