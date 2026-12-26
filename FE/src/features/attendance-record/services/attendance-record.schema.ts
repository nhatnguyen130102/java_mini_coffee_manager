import { z } from "zod";

export const attendanceRecordSchema = z.object({
    workDate: z.string().min(1, "Vui lòng chọn work date"),
    checkInTime: z.string(),
    checkOutTime: z.string(),
    lateMinutes: z.number().int(),
    earlyLeaveMinutes: z.number().int(),
    overtimeHours: z.number(),
    status: z.string().trim().min(1, "Vui lòng nhập trạng thái").max(30, "Trạng thái tối đa 30 ký tự"),
    note: z.string().trim().max(255, "Ghi chú tối đa 255 ký tự"),
    active: z.boolean(),
});

export type AttendanceRecordFormValues = z.infer<typeof attendanceRecordSchema>;
