import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Payroll } from "../types";

export const payrollDetailConfig: EntityDetailConfig<Payroll> = {
    title: "Chi tiết bảng lương",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "payrollMonth",
                    label: "Payroll Month",
                    type: "number",
                },
                {
                    key: "payrollYear",
                    label: "Payroll Year",
                    type: "number",
                },
                {
                    key: "periodStart",
                    label: "Period Start",
                    type: "date",
                },
                {
                    key: "periodEnd",
                    label: "Period End",
                    type: "date",
                },
                {
                    key: "totalGross",
                    label: "Total Gross",
                    type: "number",
                },
                {
                    key: "totalDeduction",
                    label: "Total Deduction",
                    type: "number",
                },
                {
                    key: "totalNet",
                    label: "Total Net",
                    type: "number",
                },
                {
                    key: "status",
                    label: "Trạng thái",
                },
                {
                    key: "approvedAt",
                    label: "Approved At",
                    type: "datetime",
                },
                {
                    key: "approvedBy",
                    path: "approvedBy.name",
                    label: "Approved By",
                    type: "badge",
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
