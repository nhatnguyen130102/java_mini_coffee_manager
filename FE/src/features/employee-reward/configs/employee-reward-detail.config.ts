import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { EmployeeReward } from "../types";

export const employeeRewardDetailConfig: EntityDetailConfig<EmployeeReward> = {
    title: "Chi tiết khen thưởng",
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
                    key: "rewardDate",
                    label: "Reward Date",
                    type: "date",
                },
                {
                    key: "rewardType",
                    label: "Reward Type",
                },
                {
                    key: "rewardAmount",
                    label: "Reward Amount",
                    type: "number",
                },
                {
                    key: "description",
                    label: "Mô tả",
                },
                {
                    key: "status",
                    label: "Trạng thái",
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
