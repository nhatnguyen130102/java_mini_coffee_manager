import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { SysFunction } from "../types";

export const sysFunctionDetailConfig: EntityDetailConfig<SysFunction> = {
    title: "Chi tiết sysfunction",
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
                    key: "apiPath",
                    label: "Api Path",
                },
                {
                    key: "httpMethod",
                    label: "Http Method",
                },
                {
                    key: "module",
                    label: "Module",
                },
                {
                    key: "permission",
                    label: "Permission",
                },
                {
                    key: "publicApi",
                    label: "Public Api",
                    type: "boolean",
                },
                {
                    key: "controllerName",
                    label: "Controller Name",
                },
                {
                    key: "methodName",
                    label: "Method Name",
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
