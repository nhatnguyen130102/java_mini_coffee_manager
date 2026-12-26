import { z } from "zod";

export const employeeScheduleSchema = z.object({
    workDate: z.string().min(1, "Vui lòng chọn work date"),
    status: z.string().trim().min(1, "Vui lòng nhập trạng thái").max(30, "Trạng thái tối đa 30 ký tự"),
    note: z.string().trim().max(255, "Ghi chú tối đa 255 ký tự"),
    active: z.boolean(),
});

export type EmployeeScheduleFormValues = z.infer<typeof employeeScheduleSchema>;
