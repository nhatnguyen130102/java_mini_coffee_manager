import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { EmployeeSchedule } from "../types";

export const employeeScheduleDetailConfig: EntityDetailConfig<EmployeeSchedule> = {
    title: "Chi tiết lịch làm việc",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "employee",
                    path: "employee.name",
                    label: "Nhân viên",
                    type: "badge",
                },
                {
                    key: "workShift",
                    path: "workShift.name",
                    label: "Ca làm việc",
                    type: "badge",
                },
                {
                    key: "workDate",
                    label: "Work Date",
                    type: "date",
                },
                {
                    key: "status",
                    label: "Trạng thái",
                },
                {
                    key: "note",
                    label: "Ghi chú",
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
