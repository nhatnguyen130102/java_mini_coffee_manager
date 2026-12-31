import { z } from "zod";

const baseUserSchema = z.object({
    username: z.string().trim()
        .min(1, "Vui lòng nhập tên đăng nhập")
        .max(50, "Tên đăng nhập tối đa 50 ký tự"),

    email: z.string().trim()
        .min(1, "Vui lòng nhập email")
        .max(100, "Email tối đa 100 ký tự")
        .email("Email không hợp lệ"),

    phoneNumber: z.string().trim()
        .max(20, "Số điện thoại tối đa 20 ký tự"),

    fullName: z.string().trim()
        .max(100, "Họ tên tối đa 100 ký tự"),

    address: z.string().trim()
        .max(255, "Địa chỉ tối đa 255 ký tự"),

    dateOfBirth: z.string(),

    active: z.boolean(),

    roleId: z.number()
        .int()
        .positive("Vui lòng chọn vai trò"),

    password: z.string(),
    confirmPassword: z.string(),
});

export const createUserSchema = baseUserSchema.superRefine(
    (data, ctx) => {
        if (data.password.length < 6) {
            ctx.addIssue({
                code: "custom",
                path: ["password"],
                message: "Mật khẩu phải có ít nhất 6 ký tự",
            });
        }

        if (data.password.length > 100) {
            ctx.addIssue({
                code: "custom",
                path: ["password"],
                message: "Mật khẩu tối đa 100 ký tự",
            });
        }

        if (!data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "Vui lòng xác nhận mật khẩu",
            });
        } else if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "Mật khẩu xác nhận không khớp",
            });
        }
    }
);

export const updateUserSchema = baseUserSchema.superRefine(
    (data, ctx) => {
        // Không nhập password thì bỏ qua
        if (!data.password && !data.confirmPassword) {
            return;
        }

        if (data.password.length < 6) {
            ctx.addIssue({
                code: "custom",
                path: ["password"],
                message: "Mật khẩu phải có ít nhất 6 ký tự",
            });
        }

        if (data.password.length > 100) {
            ctx.addIssue({
                code: "custom",
                path: ["password"],
                message: "Mật khẩu tối đa 100 ký tự",
            });
        }

        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "Mật khẩu xác nhận không khớp",
            });
        }
    }
);

export type UserFormValues = z.infer<typeof baseUserSchema>;