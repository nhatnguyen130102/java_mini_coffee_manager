import { z } from "zod";

export const registerSchema = z
    .object({
        username: z
            .string()
            .trim()
            .min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),

        email: z
            .email("Email không hợp lệ"),

        password: z
            .string()
            .min(8, "Mật khẩu phải có ít nhất 8 ký tự")
            .regex(/[A-Z]/, "Mật khẩu phải có ít nhất 1 chữ hoa")
            .regex(/[0-9]/, "Mật khẩu phải có ít nhất 1 chữ số")
            .regex(
                /[^a-zA-Z0-9]/,
                "Mật khẩu phải có ít nhất 1 ký tự đặc biệt"
            ),

        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Mật khẩu xác nhận không khớp",
        path: ["confirmPassword"],
    });

export type RegisterFormValues = z.infer<typeof registerSchema>;
