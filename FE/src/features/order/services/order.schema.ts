import { z } from "zod";

export const orderSchema = z.object({
    orderTime: z.string().min(1, "Vui lòng chọn order time"),
    tableNumber: z.string().trim().max(30, "Table Number tối đa 30 ký tự"),
    orderType: z.string().trim().max(30, "Order Type tối đa 30 ký tự"),
    subtotal: z.number().nonnegative("Subtotal không hợp lệ"),
    discountAmount: z.number(),
    taxAmount: z.number(),
    totalAmount: z.number().nonnegative("Tổng tiền không hợp lệ"),
    status: z.string().trim().min(1, "Vui lòng nhập trạng thái").max(30, "Trạng thái tối đa 30 ký tự"),
    note: z.string().trim().max(255, "Ghi chú tối đa 255 ký tự"),
    active: z.boolean(),
});

export type OrderFormValues = z.infer<typeof orderSchema>;
