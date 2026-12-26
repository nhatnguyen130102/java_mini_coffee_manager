import type {
    EntityDetailConfig,
} from "@/components/shared/entity-detail/entity-detail.types";

import type { UserDetail } from "../types";

export const userDetailConfig: EntityDetailConfig<UserDetail> = {
    title: "Chi tiết người dùng",

    description: "Thông tin tài khoản trong hệ thống.",

    sections: [
        {
            title: "Thông tin cá nhân",

            fields: [
                {
                    key: "fullName",
                    label: "Họ tên",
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
                    key: "address",
                    label: "Địa chỉ",
                },
            ],
        },

        {
            title: "Thông tin tài khoản",

            fields: [
                {
                    key: "id",
                    label: "ID",
                    type: "number",
                },
                {
                    key: "code",
                    label: "Mã người dùng",
                },
                {
                    key: "username",
                    label: "Tên đăng nhập",
                },
                {
                    key: "role",
                    path: "role.name",
                    label: "Vai trò",
                    type: "badge",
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
            ],
        },
    ],
};