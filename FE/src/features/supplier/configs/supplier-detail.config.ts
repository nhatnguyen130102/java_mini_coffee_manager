import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Supplier } from "../types";

export const supplierDetailConfig: EntityDetailConfig<Supplier> = {
    title: "Chi tiết nhà cung cấp",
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
                    key: "contactName",
                    label: "Contact Name",
                },
                {
                    key: "phoneNumber",
                    label: "Số điện thoại",
                },
                {
                    key: "email",
                    label: "Email",
                },
                {
                    key: "address",
                    label: "Địa chỉ",
                },
                {
                    key: "taxCode",
                    label: "Tax Code",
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
