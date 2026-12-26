import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { SysFile } from "../types";

export const sysFileDetailConfig: EntityDetailConfig<SysFile> = {
    title: "Chi tiết sysfile",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "fileName",
                    label: "File Name",
                },
                {
                    key: "storedName",
                    label: "Stored Name",
                },
                {
                    key: "filePath",
                    label: "File Path",
                },
                {
                    key: "fileType",
                    label: "File Type",
                },
                {
                    key: "mimeType",
                    label: "Mime Type",
                },
                {
                    key: "fileSize",
                    label: "File Size",
                    type: "number",
                },
                {
                    key: "extension",
                    label: "Extension",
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
