import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { ProductRecipe } from "../types";

export const productRecipeDetailConfig: EntityDetailConfig<ProductRecipe> = {
    title: "Chi tiết công thức pha chế",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "product",
                    path: "product.name",
                    label: "Sản phẩm",
                    type: "badge",
                },
                {
                    key: "ingredient",
                    path: "ingredient.name",
                    label: "Nguyên liệu",
                    type: "badge",
                },
                {
                    key: "quantityRequired",
                    label: "Quantity Required",
                    type: "number",
                },
                {
                    key: "unit",
                    label: "Đơn vị",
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
