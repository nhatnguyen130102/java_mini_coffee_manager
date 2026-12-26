import { z } from "zod";

export const salaryStructureSchema = z.object({
    baseSalary: z.number().nonnegative("Base Salary không hợp lệ"),
    hourlyRate: z.number(),
    overtimeRate: z.number(),
    allowance: z.number(),
    insuranceDeduction: z.number(),
    effectiveFrom: z.string().min(1, "Vui lòng chọn effective from"),
    effectiveTo: z.string(),
    active: z.boolean(),
});

export type SalaryStructureFormValues = z.infer<typeof salaryStructureSchema>;
