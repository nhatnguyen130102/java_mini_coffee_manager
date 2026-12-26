import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { EmployeeViolation } from "../types";

export const employeeViolationDetailConfig: EntityDetailConfig<EmployeeViolation> = {
    title: "Chi tiết vi phạm",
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
                    key: "violationDate",
                    label: "Violation Date",
                    type: "date",
                },
                {
                    key: "violationType",
                    label: "Violation Type",
                },
                {
                    key: "penaltyAmount",
                    label: "Penalty Amount",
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
