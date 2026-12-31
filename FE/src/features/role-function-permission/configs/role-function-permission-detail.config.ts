import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { RoleFunctionPermission } from "../types";

export const roleFunctionPermissionDetailConfig: EntityDetailConfig<RoleFunctionPermission> = {
    title: "Chi tiết rolefunctionpermission",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "role",
                    path: "role.name",
                    label: "Vai trò",
                    type: "badge",
                },
                {
                    key: "sysFunction",
                    path: "sysFunction.name",
                    label: "Sys Function",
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
