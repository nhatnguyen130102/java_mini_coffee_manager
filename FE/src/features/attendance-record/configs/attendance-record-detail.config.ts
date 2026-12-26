import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { AttendanceRecord } from "../types";

export const attendanceRecordDetailConfig: EntityDetailConfig<AttendanceRecord> = {
    title: "Chi tiết chấm công",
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
                    key: "schedule",
                    path: "schedule.name",
                    label: "Schedule",
                    type: "badge",
                },
                {
                    key: "workDate",
                    label: "Work Date",
                    type: "date",
                },
                {
                    key: "checkInTime",
                    label: "Check In Time",
                    type: "datetime",
                },
                {
                    key: "checkOutTime",
                    label: "Check Out Time",
                    type: "datetime",
                },
                {
                    key: "lateMinutes",
                    label: "Late Minutes",
                    type: "number",
                },
                {
                    key: "earlyLeaveMinutes",
                    label: "Early Leave Minutes",
                    type: "number",
                },
                {
                    key: "overtimeHours",
                    label: "Overtime Hours",
                    type: "number",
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
