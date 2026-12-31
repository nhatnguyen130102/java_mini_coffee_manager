import { z } from "zod";

export const unitSchema = z.object({
    name: z.string().trim().min(1, "Vui lòng nhập tên").max(100, "Tên tối đa 100 ký tự"),
    symbol: z.string().trim().min(1, "Vui lòng nhập symbol").max(20, "Symbol tối đa 20 ký tự"),
    description: z.string().trim().max(255, "Mô tả tối đa 255 ký tự"),
    active: z.boolean(),
});

export type UnitFormValues = z.infer<typeof unitSchema>;
