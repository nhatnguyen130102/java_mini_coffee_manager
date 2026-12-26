import { z } from "zod";

export const paymentSchema = z.object({
    paymentMethod: z.string().trim().min(1, "Vui lòng nhập payment method").max(30, "Payment Method tối đa 30 ký tự"),
    amount: z.number().nonnegative("Số tiền không hợp lệ"),
    paidAt: z.string(),
    transactionRef: z.string().trim().max(100, "Transaction Ref tối đa 100 ký tự"),
    status: z.string().trim().min(1, "Vui lòng nhập trạng thái").max(30, "Trạng thái tối đa 30 ký tự"),
    active: z.boolean(),
});

export type PaymentFormValues = z.infer<typeof paymentSchema>;
