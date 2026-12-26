import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { OrderItem } from "../types";

export const orderItemDetailConfig: EntityDetailConfig<OrderItem> = {
    title: "Chi tiết chi tiết đơn hàng",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "order",
                    path: "order.name",
                    label: "Đơn hàng",
                    type: "badge",
                },
                {
                    key: "product",
                    path: "product.name",
                    label: "Sản phẩm",
                    type: "badge",
                },
                {
                    key: "quantity",
                    label: "Số lượng",
                    type: "number",
                },
                {
                    key: "unitPrice",
                    label: "Unit Price",
                    type: "number",
                },
                {
                    key: "discountAmount",
                    label: "Discount Amount",
                    type: "number",
                },
                {
                    key: "lineTotal",
                    label: "Line Total",
                    type: "number",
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
