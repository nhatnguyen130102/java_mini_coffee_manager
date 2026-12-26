import { z } from "zod";

export const payrollSchema = z.object({
    payrollMonth: z.number().int().nonnegative("Payroll Month không hợp lệ"),
    payrollYear: z.number().int().nonnegative("Payroll Year không hợp lệ"),
    periodStart: z.string().min(1, "Vui lòng chọn period start"),
    periodEnd: z.string().min(1, "Vui lòng chọn period end"),
    totalGross: z.number(),
    totalDeduction: z.number(),
    totalNet: z.number(),
    status: z.string().trim().min(1, "Vui lòng nhập trạng thái").max(30, "Trạng thái tối đa 30 ký tự"),
    approvedAt: z.string(),
    active: z.boolean(),
});

export type PayrollFormValues = z.infer<typeof payrollSchema>;
