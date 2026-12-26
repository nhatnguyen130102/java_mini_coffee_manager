import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Position } from "../types";

export const positionDetailConfig: EntityDetailConfig<Position> = {
    title: "Chi tiết chức vụ",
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
                    key: "baseSalary",
                    label: "Base Salary",
                    type: "number",
                },
                {
                    key: "description",
                    label: "Mô tả",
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
