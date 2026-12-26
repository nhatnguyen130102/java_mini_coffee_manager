import { z } from "zod";

export const employeeViolationSchema = z.object({
    violationDate: z.string().min(1, "Vui lòng chọn violation date"),
    violationType: z.string().trim().min(1, "Vui lòng nhập violation type").max(100, "Violation Type tối đa 100 ký tự"),
    penaltyAmount: z.number(),
    description: z.string().trim().max(500, "Mô tả tối đa 500 ký tự"),
    status: z.string().trim().min(1, "Vui lòng nhập trạng thái").max(30, "Trạng thái tối đa 30 ký tự"),
    active: z.boolean(),
});

export type EmployeeViolationFormValues = z.infer<typeof employeeViolationSchema>;
