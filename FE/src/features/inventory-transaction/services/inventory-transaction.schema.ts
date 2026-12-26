import { z } from "zod";

export const inventoryTransactionSchema = z.object({
    transactionType: z.string().trim().min(1, "Vui lòng nhập transaction type").max(30, "Transaction Type tối đa 30 ký tự"),
    quantity: z.number().nonnegative("Số lượng không hợp lệ"),
    unitCost: z.number(),
    balanceAfter: z.number(),
    referenceCode: z.string().trim().max(50, "Reference Code tối đa 50 ký tự"),
    transactionDate: z.string().min(1, "Vui lòng chọn transaction date"),
    note: z.string().trim().max(255, "Ghi chú tối đa 255 ký tự"),
    active: z.boolean(),
});

export type InventoryTransactionFormValues = z.infer<typeof inventoryTransactionSchema>;
