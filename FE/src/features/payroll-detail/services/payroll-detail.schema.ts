import { z } from "zod";

export const payrollDetailSchema = z.object({
    workDays: z.number(),
    overtimeHours: z.number(),
    baseSalary: z.number().nonnegative("Base Salary không hợp lệ"),
    allowance: z.number(),
    overtimePay: z.number(),
    rewardAmount: z.number(),
    violationDeduction: z.number(),
    insuranceDeduction: z.number(),
    grossSalary: z.number().nonnegative("Gross Salary không hợp lệ"),
    netSalary: z.number().nonnegative("Net Salary không hợp lệ"),
    note: z.string().trim().max(255, "Ghi chú tối đa 255 ký tự"),
    active: z.boolean(),
});

export type PayrollDetailFormValues = z.infer<typeof payrollDetailSchema>;
