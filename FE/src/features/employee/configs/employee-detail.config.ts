import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { Employee } from "../types";

export const employeeDetailConfig: EntityDetailConfig<Employee> = {
    title: "Chi tiết nhân viên",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "user",
                    path: "user.name",
                    label: "User",
                    type: "badge",
                },
                {
                    key: "position",
                    path: "position.name",
                    label: "Chức vụ",
                    type: "badge",
                },
                {
                    key: "fullName",
                    label: "Họ tên",
                },
                {
                    key: "phoneNumber",
                    label: "Số điện thoại",
                },
                {
                    key: "hireDate",
                    label: "Ngày vào làm",
                    type: "date",
                },
                {
                    key: "terminationDate",
                    label: "Termination Date",
                    type: "date",
                },
                {
                    key: "salaryType",
                    label: "Salary Type",
                },
                {
                    key: "baseSalary",
                    label: "Base Salary",
                    type: "number",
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
