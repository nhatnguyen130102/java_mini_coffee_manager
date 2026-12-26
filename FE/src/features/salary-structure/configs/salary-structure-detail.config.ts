import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { SalaryStructure } from "../types";

export const salaryStructureDetailConfig: EntityDetailConfig<SalaryStructure> = {
    title: "Chi tiết cơ cấu lương",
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
                    key: "baseSalary",
                    label: "Base Salary",
                    type: "number",
                },
                {
                    key: "hourlyRate",
                    label: "Hourly Rate",
                    type: "number",
                },
                {
                    key: "overtimeRate",
                    label: "Overtime Rate",
                    type: "number",
                },
                {
                    key: "allowance",
                    label: "Allowance",
                    type: "number",
                },
                {
                    key: "insuranceDeduction",
                    label: "Insurance Deduction",
                    type: "number",
                },
                {
                    key: "effectiveFrom",
                    label: "Effective From",
                    type: "date",
                },
                {
                    key: "effectiveTo",
                    label: "Effective To",
                    type: "date",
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
