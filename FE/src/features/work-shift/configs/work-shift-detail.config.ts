import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { WorkShift } from "../types";

export const workShiftDetailConfig: EntityDetailConfig<WorkShift> = {
    title: "Chi tiết ca làm việc",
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
                    key: "startTime",
                    label: "Giờ bắt đầu",
                },
                {
                    key: "endTime",
                    label: "Giờ kết thúc",
                },
                {
                    key: "breakMinutes",
                    label: "Break Minutes",
                    type: "number",
                },
                {
                    key: "shiftAllowance",
                    label: "Shift Allowance",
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
