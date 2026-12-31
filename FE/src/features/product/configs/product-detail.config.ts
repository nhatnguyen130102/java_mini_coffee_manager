import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Product } from "../types";

export const productDetailConfig: EntityDetailConfig<Product> = {
    title: "Chi tiết sản phẩm",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "category",
                    path: "category.name",
                    label: "Danh mục",
                    type: "badge",
                },
                {
                    key: "name",
                    label: "Tên",
                },
                {
                    key: "price",
                    label: "Giá bán",
                    type: "number",
                },
                {
                    key: "costPrice",
                    label: "Giá vốn",
                    type: "number",
                },
                {
                    key: "unit.name",
                    label: "Đơn vị",
                },
                {
                    key: "imageUrl",
                    label: "Hình ảnh",
                },
                {
                    key: "description",
                    label: "Mô tả",
                },
                {
                    key: "isAvailable",
                    label: "Còn bán",
                    type: "boolean",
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
