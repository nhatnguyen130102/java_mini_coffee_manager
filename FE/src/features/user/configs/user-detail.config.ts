import type { EntityDetailConfig } from "@/components/shared/entity-detail/entity-detail.types";
import type { User } from "../types";

export const userDetailConfig: EntityDetailConfig<User> = {
    title: "Chi tiết người dùng",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {
            title: "Thông tin chính",
            fields: [
                {
                    key: "username",
                    label: "Tên đăng nhập",
                },
                {
                    key: "email",
                    label: "Email",
                },
                {
                    key: "phoneNumber",
                    label: "Số điện thoại",
                },
                {
                    key: "fullName",
                    label: "Họ tên",
                },
                {
                    key: "address",
                    label: "Địa chỉ",
                },
                {
                    key: "dateOfBirth",
                    label: "Ngày sinh",
                    type: "date",
                },
                {
                    key: "status",
                    label: "Trạng thái",
                },
                {
                    key: "role",
                    path: "role.name",
                    label: "Vai trò",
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
