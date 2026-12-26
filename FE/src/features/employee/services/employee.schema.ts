import { z } from "zod";

export const employeeSchema = z.object({
    fullName: z.string().trim().min(1, "Vui lòng nhập họ tên").max(100, "Họ tên tối đa 100 ký tự"),
    phoneNumber: z.string().trim().max(20, "Số điện thoại tối đa 20 ký tự"),
    hireDate: z.string().min(1, "Vui lòng chọn ngày vào làm"),
    terminationDate: z.string(),
    salaryType: z.string().trim().max(30, "Salary Type tối đa 30 ký tự"),
    baseSalary: z.number(),
    status: z.string().trim().min(1, "Vui lòng nhập trạng thái").max(30, "Trạng thái tối đa 30 ký tự"),
    active: z.boolean(),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;
