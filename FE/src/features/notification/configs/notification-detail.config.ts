import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Notification } from "../types";

export const notificationDetailConfig: EntityDetailConfig<Notification> = {
    title: "Chi tiết thông báo",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "title",
                    label: "Tiêu đề",
                },
                {
                    key: "content",
                    label: "Nội dung",
                },
                {
                    key: "type",
                    label: "Loại",
                },
                {
                    key: "referenceId",
                    label: "Reference Id",
                    type: "number",
                },
                {
                    key: "publishedAt",
                    label: "Published At",
                    type: "datetime",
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
