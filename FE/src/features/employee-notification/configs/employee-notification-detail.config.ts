import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { EmployeeNotification } from "../types";

export const employeeNotificationDetailConfig: EntityDetailConfig<EmployeeNotification> = {
    title: "Chi tiết thông báo nhân viên",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "notification",
                    path: "notification.name",
                    label: "Thông báo",
                    type: "badge",
                },
                {
                    key: "employee",
                    path: "employee.name",
                    label: "Nhân viên",
                    type: "badge",
                },
                {
                    key: "isRead",
                    label: "Đã đọc",
                    type: "boolean",
                },
                {
                    key: "readAt",
                    label: "Read At",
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
