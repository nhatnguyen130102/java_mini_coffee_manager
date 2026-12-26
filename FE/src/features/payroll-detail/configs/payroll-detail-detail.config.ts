import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { PayrollDetail } from "../types";

export const payrollDetailDetailConfig: EntityDetailConfig<PayrollDetail> = {
    title: "Chi tiết chi tiết bảng lương",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "payroll",
                    path: "payroll.name",
                    label: "Bảng lương",
                    type: "badge",
                },
                {
                    key: "employee",
                    path: "employee.name",
                    label: "Nhân viên",
                    type: "badge",
                },
                {
                    key: "workDays",
                    label: "Work Days",
                    type: "number",
                },
                {
                    key: "overtimeHours",
                    label: "Overtime Hours",
                    type: "number",
                },
                {
                    key: "baseSalary",
                    label: "Base Salary",
                    type: "number",
                },
                {
                    key: "allowance",
                    label: "Allowance",
                    type: "number",
                },
                {
                    key: "overtimePay",
                    label: "Overtime Pay",
                    type: "number",
                },
                {
                    key: "rewardAmount",
                    label: "Reward Amount",
                    type: "number",
                },
                {
                    key: "violationDeduction",
                    label: "Violation Deduction",
                    type: "number",
                },
                {
                    key: "insuranceDeduction",
                    label: "Insurance Deduction",
                    type: "number",
                },
                {
                    key: "grossSalary",
                    label: "Gross Salary",
                    type: "number",
                },
                {
                    key: "netSalary",
                    label: "Net Salary",
                    type: "number",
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
