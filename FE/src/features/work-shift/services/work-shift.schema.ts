import { z } from "zod";

export const workShiftSchema = z.object({
    name: z.string().trim().min(1, "Vui lòng nhập tên").max(100, "Tên tối đa 100 ký tự"),
    startTime: z.string().min(1, "Vui lòng chọn giờ bắt đầu"),
    endTime: z.string().min(1, "Vui lòng chọn giờ kết thúc"),
    breakMinutes: z.number().int(),
    shiftAllowance: z.number(),
    description: z.string().trim().max(255, "Mô tả tối đa 255 ký tự"),
    active: z.boolean(),
});

export type WorkShiftFormValues = z.infer<typeof workShiftSchema>;
