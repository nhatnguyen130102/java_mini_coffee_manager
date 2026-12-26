import { z } from "zod";

export const orderItemSchema = z.object({
    quantity: z.number().int().nonnegative("Số lượng không hợp lệ"),
    unitPrice: z.number().nonnegative("Unit Price không hợp lệ"),
    discountAmount: z.number(),
    lineTotal: z.number().nonnegative("Line Total không hợp lệ"),
    note: z.string().trim().max(255, "Ghi chú tối đa 255 ký tự"),
    active: z.boolean(),
});

export type OrderItemFormValues = z.infer<typeof orderItemSchema>;
