import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Payment } from "../types";

export const paymentDetailConfig: EntityDetailConfig<Payment> = {
    title: "Chi tiết thanh toán",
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
                    key: "paymentMethod",
                    label: "Payment Method",
                },
                {
                    key: "amount",
                    label: "Số tiền",
                    type: "number",
                },
                {
                    key: "paidAt",
                    label: "Paid At",
                    type: "datetime",
                },
                {
                    key: "transactionRef",
                    label: "Transaction Ref",
                },
                {
                    key: "status",
                    label: "Trạng thái",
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
