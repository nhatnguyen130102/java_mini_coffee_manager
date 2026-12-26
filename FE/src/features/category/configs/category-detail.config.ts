import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Category } from "../types";

export const categoryDetailConfig: EntityDetailConfig<Category> = {
    title: "Chi tiết danh mục",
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
                    key: "description",
                    label: "Mô tả",
                },
                {
                    key: "parent",
                    path: "parent.name",
                    label: "Danh mục cha",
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
