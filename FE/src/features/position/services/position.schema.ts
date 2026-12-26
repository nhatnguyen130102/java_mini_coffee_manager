import { z } from "zod";

export const positionSchema = z.object({
    name: z.string().trim().min(1, "Vui lòng nhập tên").max(100, "Tên tối đa 100 ký tự"),
    baseSalary: z.number(),
    description: z.string().trim().max(255, "Mô tả tối đa 255 ký tự"),
    active: z.boolean(),
});

export type PositionFormValues = z.infer<typeof positionSchema>;
