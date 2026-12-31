import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { SidebarFunctionMapping } from "../types";

export const sidebarFunctionMappingDetailConfig: EntityDetailConfig<SidebarFunctionMapping> = {
    title: "Chi tiết sidebarfunctionmapping",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "sidebarCode",
                    label: "Sidebar Code",
                },
                {
                    key: "action",
                    label: "Action",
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
