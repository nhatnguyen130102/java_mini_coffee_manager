import { z } from "zod";

export const userSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, "Tên đăng nhập tối thiểu 3 ký tự")
        .max(50, "Tên đăng nhập tối đa 50 ký tự"),

    email: z.email("Email không hợp lệ"),

    fullName: z
        .string()
        .trim()
        .min(1, "Vui lòng nhập họ tên")
        .max(100, "Họ tên tối đa 100 ký tự"),

    phoneNumber: z
        .string()
        .trim()
        .max(20, "Số điện thoại tối đa 20 ký tự"),

    address: z
        .string()
        .trim()
        .max(255, "Địa chỉ tối đa 255 ký tự"),

    password: z.string(),

    roleId: z
        .number()
        .int()
        .positive("Vui lòng chọn vai trò"),

    active: z.boolean(),
});

export type UserFormValues = z.infer<typeof userSchema>;
